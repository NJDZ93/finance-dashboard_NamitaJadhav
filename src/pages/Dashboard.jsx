import { useState } from "react";


import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import OverviewCharts from "../components/charts/OverviewCharts";
import TransactionsTable from "../components/transactions/TransactionsTable";
import Insights from "../components/insights/insights"; 

const Dashboard = ({ role, setRole }) => {
  
  // 🔥 STATE FOR INSIGHTS DATA
  const [transactionsData, setTransactionsData] = useState([]);

  return (
    <div className="flex min-h-screen bg-gray-950 text-white">
      
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 p-6 space-y-10">

        {/* Topbar */}
        <Topbar role={role} setRole={setRole} />

        {/* ================= DASHBOARD SECTION ================= */}
        <div id="dashboard" className="space-y-6">
          
          <h1 className="text-2xl font-semibold">
            Dashboard Overview
          </h1>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-2xl shadow-xl border border-gray-800">
              <p className="text-gray-400 text-sm">Total Balance</p>
              <h2 className="text-3xl font-bold mt-2">₹50,000</h2>
              <p className="text-green-400 text-sm mt-2">+2.5%</p>
            </div>

            <div className="bg-gradient-to-br from-green-900/30 to-gray-900 p-6 rounded-2xl shadow-xl border border-green-800/30">
              <p className="text-gray-400 text-sm">Income</p>
              <h2 className="text-3xl font-bold mt-2 text-green-400">
                ₹70,000
              </h2>
              <p className="text-green-400 text-sm mt-2">+5.1%</p>
            </div>

            <div className="bg-gradient-to-br from-red-900/30 to-gray-900 p-6 rounded-2xl shadow-xl border border-red-800/30">
              <p className="text-gray-400 text-sm">Expenses</p>
              <h2 className="text-3xl font-bold mt-2 text-red-400">
                ₹20,000
              </h2>
              <p className="text-red-400 text-sm mt-2">-1.8%</p>
            </div>

          </div>

          {/* Charts */}
          <OverviewCharts />
        </div>

        {/* ================= TRANSACTIONS SECTION ================= */}
        <div id="transactions" className="space-y-4">
          <h2 className="text-xl font-semibold">Transactions</h2>

          {/* ✅ PASS DATA TO DASHBOARD */}
          <TransactionsTable 
            role={role} 
            setTransactionsData={setTransactionsData} 
          />
        </div>

        {/* ================= INSIGHTS SECTION ================= */}
        <div id="insights" className="space-y-4">
          <h2 className="text-xl font-semibold">Insights</h2>

          {/* ✅ REAL INSIGHTS */}
          <Insights data={transactionsData} />
        </div>

      </div>
    </div>
  );
};

export default Dashboard;