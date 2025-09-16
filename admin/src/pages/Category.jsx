import { useState } from "react";
import { Edit, Trash2, Plus, Search, Eye } from "lucide-react";

const Category = () => {
  // 🔹 Mock Data
  const initialData = [
    { id: "940D", icon: "https://cdn-icons-png.flaticon.com/512/2921/2921822.png", name: "Krina Bhalodiya", description: "Krina Bhalodiya", published: false },
    { id: "0C24", icon: "https://cdn-icons-png.flaticon.com/512/2921/2921822.png", name: "Fish & Meat", description: "Fish & Meat"  },
    { id: "0BE8", icon: "https://cdn-icons-png.flaticon.com/512/415/415682.png", name: "Fruits & Vegetable", description: "Fruits & Vegetable" },
    { id: "0BC4", icon: "https://cdn-icons-png.flaticon.com/512/3176/3176362.png", name: "Cooking Essentials", description: "Cooking Essentials" },
    { id: "0BA0", icon: "https://cdn-icons-png.flaticon.com/512/1046/1046784.png", name: "Biscuits & Cakes", description: "Biscuits & Cakes" },
    { id: "0B49", icon: "https://cdn-icons-png.flaticon.com/512/992/992700.png", name: "Household Tools", description: "Household Tools" },
    { id: "0B0E", icon: "https://cdn-icons-png.flaticon.com/512/616/616408.png", name: "Pet Care", description: "Pet Care" },
    { id: "0A8A", icon: "https://cdn-icons-png.flaticon.com/512/2921/2921823.png", name: "Beauty & Healths", description: "Beauty & Healths" },
    { id: "0A6A", icon: "https://cdn-icons-png.flaticon.com/512/1046/1046783.png", name: "Jam & Jelly", description: "Jam & Jelly" },
    { id: "0A29", icon: "https://cdn-icons-png.flaticon.com/512/1046/1046787.png", name: "Milk & Dairy", description: "Milk & Dairy" },
  ];

  // 🔹 States
  const [data, setData] = useState(initialData);
  const [search, setSearch] = useState("");

  // 🔹 Delete category
  const handleDelete = (id) => {
    setData(data.filter((cat) => cat.id !== id));
  };

  // 🔹 Toggle Published
  const togglePublished = (id) => {
    setData(
      data.map((cat) =>
        cat.id === id ? { ...cat, published: !cat.published } : cat
      )
    );
  };

  // 🔹 Filtered data
  const filteredData = data.filter((cat) =>
    cat.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="bg-white shadow-md rounded-lg p-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold">Category</h2>
          <div className="flex gap-2 flex-wrap">
            {/* <button className="bg-blue-500 text-white px-4 py-2 rounded">Export</button>
            <button className="bg-gray-500 text-white px-4 py-2 rounded">Import</button>
            <button className="bg-orange-400 text-white px-4 py-2 rounded">Bulk Action</button> */}
            <button className="bg-red-500 text-white px-4 py-2 rounded">Delete</button>
            <button className="bg-emerald-600 text-white px-4 py-2 rounded flex items-center gap-1">
              <Plus size={18} /> Add Category
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="flex gap-2 mb-4">
          <div className="flex border rounded w-full">
            <input
              type="text"
              placeholder="Search by Category name"
              className="flex-1 px-2 py-1 outline-none"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="bg-green-500 px-3 text-white flex items-center">
              <Search size={18} />
            </button>
          </div>
          <button
            className="bg-gray-300 px-4 py-1 rounded"
            onClick={() => setSearch("")}
          >
            Reset
          </button>
        </div>

        {/* Table */}
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2"><input type="checkbox" /></th>
              <th className="p-2">ID</th>
              <th className="p-2">Icon</th>
              <th className="p-2">Name</th>
              <th className="p-2">Description</th>
              {/* <th className="p-2">Published</th> */}
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((cat) => (
              <tr key={cat.id} className="border-b hover:bg-gray-50">
                <td className="p-2"><input type="checkbox" /></td>
                <td className="p-2 font-semibold">{cat.id}</td>
                <td className="p-2">
                  {cat.icon ? (
                    <img src={cat.icon} alt={cat.name} className="w-8 h-8" />
                  ) : (
                    <span className="text-gray-400">No Icon</span>
                  )}
                </td>
                <td className="p-2">{cat.name}</td>
                <td className="p-2">{cat.description}</td>
                {/* <td className="p-2">
                  <label className="inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={cat.published}
                      onChange={() => togglePublished(cat.id)}
                      className="sr-only peer"
                    />
                    <div className="relative w-11 h-6 bg-gray-200 rounded-full peer-checked:bg-green-500"></div>
                  </label>
                </td> */}
                <td className="p-2 flex gap-2">
                  {/* <button className="text-blue-500"><Eye size={18} /></button> */}
                  <button className="text-yellow-500"><Edit size={18} /></button>
                  <button
                    className="text-red-500"
                    onClick={() => handleDelete(cat.id)}
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
            {filteredData.length === 0 && (
              <tr>
                <td colSpan="7" className="text-center p-4 text-gray-400">
                  No categories found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Category;
