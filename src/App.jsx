import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Dashboard from "./pages/Dashboard";

function App() {
  const [role, setRole] = useState("viewer");

  return (
    <BrowserRouter>
      <div className="bg-gray-950 text-white min-h-screen">
        <Routes>
          <Route 
            path="/" 
            element={<Dashboard role={role} setRole={setRole} />} 
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;