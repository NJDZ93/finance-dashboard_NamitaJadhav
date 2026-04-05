const Topbar = ({ role, setRole }) => {
  return (
    <div className="flex justify-between items-center bg-gray-900/60 backdrop-blur-md border border-gray-800 p-4 rounded-xl">
      
      {/* Search */}
      <input
        type="text"
        placeholder="Search..."
        className="bg-gray-800 px-4 py-2 rounded-lg outline-none"
      />

      {/* Right side */}
      <div className="flex items-center gap-4">
        
        {/* Role Switch */}
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="bg-gray-800 px-3 py-2 rounded-lg"
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>

        {/* Profile */}
        <div className="w-8 h-8 bg-gray-700 rounded-full"></div>

      </div>
    </div>
  );
};

export default Topbar;