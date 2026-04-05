import React from "react";

const Insights = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
        <p className="text-gray-400">No data available</p>
      </div>
    );
  }

  // FORMATTER
  const formatCurrency = (num) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(num);

  // CALCULATIONS
  const income = data
    .filter((tx) => tx.type === "income")
    .reduce((acc, tx) => acc + tx.amount, 0);

  const expenses = data
    .filter((tx) => tx.type === "expense")
    .reduce((acc, tx) => acc + tx.amount, 0);

  const balance = income - expenses;

  // CATEGORY
  const categoryMap = {};
  data.forEach((tx) => {
    if (tx.type === "expense") {
      categoryMap[tx.category] =
        (categoryMap[tx.category] || 0) + tx.amount;
    }
  });

  const highestCategory =
    Object.keys(categoryMap).length > 0
      ? Object.keys(categoryMap).reduce((a, b) =>
          categoryMap[a] > categoryMap[b] ? a : b
        )
      : "N/A";

  // SMART MESSAGE
  const insightMessage =
    expenses > income
      ? "⚠️ Your expenses are higher than income!"
      : `💡 You spend most on ${highestCategory}. Try optimizing it.`;

  return (
    <div className="grid md:grid-cols-2 gap-6">
      
      {/* Net Balance */}
      <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
        <p className="text-gray-400">💰 Net Balance</p>
        <h2 className="text-2xl font-bold mt-2">
          {formatCurrency(balance)}
        </h2>
      </div>

      {/* Income vs Expense */}
      <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
        <p className="text-gray-400">📊 Income vs Expense</p>
        <p className="mt-2 text-green-400">
          Income: {formatCurrency(income)}
        </p>
        <p className="text-red-400">
          Expense: {formatCurrency(expenses)}
        </p>
      </div>

      {/* Top Category */}
      <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
        <p className="text-gray-400">🏆 Top Spending Category</p>
        <h2 className="text-xl font-semibold mt-2">
          {highestCategory}
        </h2>
      </div>

      {/* Insight */}
      <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
        <p className="text-gray-400">💡 Insight</p>
        <p className="mt-2 text-gray-300">{insightMessage}</p>
      </div>

    </div>
  );
};

export default Insights;