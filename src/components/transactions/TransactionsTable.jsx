import { useState, useEffect } from "react";

const initialData = [
  { id: 1, date: "2026-04-01", category: "Food", amount: 500, type: "expense" },
  { id: 2, date: "2026-04-02", category: "Salary", amount: 10000, type: "income" },
  { id: 3, date: "2026-04-03", category: "Shopping", amount: 2000, type: "expense" },
  { id: 4, date: "2026-04-04", category: "Freelance", amount: 5000, type: "income" },
];

const TransactionsTable = ({ role, setTransactionsData }) => {

  // ✅ LOAD FROM LOCAL STORAGE
  const savedData = JSON.parse(localStorage.getItem("transactions"));

  const [transactions, setTransactions] = useState(
    savedData || initialData
  );

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    date: "",
    category: "",
    amount: "",
    type: "expense",
  });

  // ✅ SAVE TO LOCAL STORAGE
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  // ✅ SEND DATA TO DASHBOARD (Insights)
  useEffect(() => {
    if (setTransactionsData) {
      setTransactionsData(transactions);
    }
  }, [transactions, setTransactionsData]);

  // DELETE
  const handleDelete = (id) => {
    setTransactions(transactions.filter((tx) => tx.id !== id));
  };

  // INPUT CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ADD + EDIT
  const handleSave = () => {
    if (!formData.category || !formData.amount) {
      alert("Please fill all fields");
      return;
    }

    if (editingId) {
      const updated = transactions.map((tx) =>
        tx.id === editingId
          ? { ...tx, ...formData, amount: Number(formData.amount) }
          : tx
      );
      setTransactions(updated);
      setEditingId(null);
    } else {
      const newTx = {
        id: Date.now(),
        ...formData,
        amount: Number(formData.amount),
      };
      setTransactions([newTx, ...transactions]);
    }

    setShowModal(false);

    setFormData({
      date: "",
      category: "",
      amount: "",
      type: "expense",
    });
  };

  // FILTER
  const filteredData = transactions.filter((tx) => {
    return (
      tx.category.toLowerCase().includes(search.toLowerCase()) &&
      (filter === "all" || tx.type === filter)
    );
  });

  return (
    <div className="bg-gray-900 p-6 rounded-2xl shadow-lg border border-gray-800">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between gap-4 mb-4">
        <h2 className="text-lg font-semibold">Transactions</h2>

        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Search category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-gray-800 px-3 py-2 rounded-lg outline-none"
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-gray-800 px-3 py-2 rounded-lg"
          >
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>
      </div>

      {/* Add Button */}
      {role === "admin" && (
        <button
          onClick={() => {
            setEditingId(null);
            setShowModal(true);
          }}
          className="bg-green-600 px-4 py-2 rounded-lg mb-4 hover:bg-green-700"
        >
          + Add Transaction
        </button>
      )}

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="text-gray-400 border-b border-gray-800">
              <th>Date</th>
              <th>Category</th>
              <th>Amount</th>
              <th>Type</th>
              {role === "admin" && <th>Actions</th>}
            </tr>
          </thead>

          <tbody>
            {filteredData.map((tx) => (
              <tr key={tx.id} className="border-b border-gray-800">
                <td>{tx.date}</td>
                <td>{tx.category}</td>
                <td>₹{tx.amount}</td>
                <td className={tx.type === "income" ? "text-green-400" : "text-red-400"}>
                  {tx.type}
                </td>

                {role === "admin" && (
                  <td className="flex gap-3">
                    <button
                      onClick={() => {
                        setEditingId(tx.id);
                        setFormData(tx);
                        setShowModal(true);
                      }}
                      className="text-blue-400"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(tx.id)}
                      className="text-red-400"
                    >
                      Delete
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-gray-900 p-6 rounded-xl w-96 space-y-4">
            
            <h2 className="text-lg font-semibold">
              {editingId ? "Edit Transaction" : "Add Transaction"}
            </h2>

            <input type="date" name="date" value={formData.date} onChange={handleChange} className="w-full bg-gray-800 p-2 rounded" />
            <input type="text" name="category" value={formData.category} onChange={handleChange} className="w-full bg-gray-800 p-2 rounded" />
            <input type="number" name="amount" value={formData.amount} onChange={handleChange} className="w-full bg-gray-800 p-2 rounded" />

            <select name="type" value={formData.type} onChange={handleChange} className="w-full bg-gray-800 p-2 rounded">
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>

            <div className="flex justify-end gap-3">
              <button onClick={() => setShowModal(false)} className="bg-gray-700 px-3 py-1 rounded">
                Cancel
              </button>

              <button onClick={handleSave} className="bg-green-600 px-3 py-1 rounded">
                {editingId ? "Update" : "Add"}
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default TransactionsTable;