import { LayoutDashboard, Receipt, Lightbulb } from "lucide-react";

const Sidebar = () => {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="w-64 bg-gray-900 min-h-screen p-5 hidden md:flex flex-col border-r border-gray-800">
      
      <h1 className="text-xl font-bold mb-8">💸 FinDash</h1>

      <nav className="flex flex-col gap-4">
        
              <div
                  onClick={() =>
                      document.getElementById("dashboard")?.scrollIntoView({
                          behavior: "smooth",
                      })
                  }
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-800 cursor-pointer"
              >
                  <LayoutDashboard size={20} />
                  <span>Dashboard</span>
              </div>

              <div
                  onClick={() =>
                      document.getElementById("transactions")?.scrollIntoView({
                          behavior: "smooth",
                      })
                  }
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-800 cursor-pointer"
              >
                  <Receipt size={20} />
                  <span>Transactions</span>
              </div>

        <div
          onClick={() => scrollToSection("insights")}
          className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-800 cursor-pointer"
        >
          <Lightbulb size={20} />
          <span>Insights</span>
        </div>

      </nav>
    </div>
  );
};

export default Sidebar;