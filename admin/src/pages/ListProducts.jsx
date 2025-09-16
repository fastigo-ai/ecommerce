import { useState } from "react";
import { Search, Eye, Edit, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

const ListProducts = () => {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Premium T-Shirts ",
      category: "Beauty & Healths",
      price: 450,
      salePrice: 450,
      stock: 4496,
      status: "Selling",
      image: "https://via.placeholder.com/40",
      published: true,
    },
    {
      id: 2,
      name: "Himalaya Powder",
      category: "Skin Care",
      price: 174.97,
      salePrice: 160,
      stock: 52,
      status: "Selling",
      image: "https://via.placeholder.com/40",
      published: true,
    },
    {
      id: 3,
      name: "Green Leaf Lettuce",
      category: "Fresh Vegetable",
      price: 112.72,
      salePrice: 112.72,
      stock: 460,
      status: "Selling",
      image: "https://via.placeholder.com/40",
      published: true,
    },
    {
      id: 4,
      name: "Green Leaf Lettuce",
      category: "Fresh Vegetable",
      price: 222.72,
      salePrice: 112.72,
      stock: 460,
      status: "Selling",
      image: "https://via.placeholder.com/40",
      published: true,
    },
    {
      id: 5,
      name: "Green Leaf Lettuce",
      category: "Fresh Vegetable",
      price: 332.72,
      salePrice: 112.72,
      stock: 460,
      status: "Selling",
      image: "https://via.placeholder.com/40",
      published: true,
    },
  ]);

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [priceFilter, setPriceFilter] = useState("");

  // Filter logic
  const filteredProducts = products.filter((p) => {
    return (
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      (categoryFilter === "" || p.category === categoryFilter) &&
      (priceFilter === "" ||
        (priceFilter === "low" && p.price < 100) ||
        (priceFilter === "medium" && p.price >= 100 && p.price < 300) ||
        (priceFilter === "high" && p.price >= 300))
    );
  });

  const togglePublish = (id) => {
    setProducts(
      products.map((p) => (p.id === id ? { ...p, published: !p.published } : p))
    );
  };

  const deleteProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Products</h1>
        <div className="flex flex-wrap gap-2">
          <Link to="/product-form">
            <button className="px-3 py-2 border rounded-xl bg-black text-white">
              Add Product
            </button>
          </Link>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search Product"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 pr-4 py-1 border rounded w-full"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="border rounded px-4 py-1"
        >
          <option value="">Category</option>
          <option value="Skin Care">Skin Care</option>
          <option value="Beauty & Healths">Beauty & Healths</option>
          <option value="Fresh Vegetable">Fresh Vegetable</option>
        </select>
        <select
          value={priceFilter}
          onChange={(e) => setPriceFilter(e.target.value)}
          className="border rounded px-4 py-1"
        >
          <option value="">Price</option>
          <option value="low">Below ₹100</option>
          <option value="medium">₹100 - ₹300</option>
          <option value="high">Above ₹300</option>
        </select>

        <button
          onClick={() => {
            setSearch("");
            setCategoryFilter("");
            setPriceFilter("");
          }}
          className="px-4 py-1 border rounded"
        >
          Reset
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2">
                <input type="checkbox" />
              </th>
              <th className="p-2 text-left">Product Name</th>
              <th className="p-2 text-left">Category</th>
              <th className="p-2 text-left">Price</th>
              <th className="p-2 text-left">Sale Price</th>
              <th className="p-2 text-left">Stock</th>
              <th className="p-2 text-left">Status</th>
              {/* <th className="p-2 text-left">View</th> */}
              <th className="p-2 text-left">Published</th>
              {/* <th className="p-2 text-left">Actions</th> */}
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((p) => (
              <tr key={p.id} className="border-t">
                <td className="p-2">
                  <input type="checkbox" />
                </td>
                <td className="p-2 flex font-serif items-center gap-2">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-8 h-8 object-cover rounded"
                  />
                  {p.name}
                </td>
                <td className="p-2 font-serif">{p.category}</td>
                <td className="p-2">₹{p.price.toFixed(2)}</td>
                <td className="p-2">₹{p.salePrice.toFixed(2)}</td>
                <td className="p-2">{p.stock}</td>
                <td className="p-2">
                  <span className="px-2 py-1 bg-green-500 text-white rounded text-sm">
                    {p.status}
                  </span>
                </td>

                <td className="p-2">
                  <label className="inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only"
                      checked={p.published}
                      onChange={() => togglePublish(p.id)}
                    />
                    <div className="w-10 h-5 bg-gray-300 rounded-full relative">
                      <div
                        className={`absolute left-0 top-0 w-5 h-5 bg-white rounded-full shadow transform transition ${
                          p.published ? "translate-x-5 bg-green-500" : ""
                        }`}
                      ></div>
                    </div>
                  </label>
                </td>
                {/* <td className="p-2 flex gap-2">
                  <Edit size={18} className="text-blue-500 cursor-pointer" />
                  <Trash2
                    size={18}
                    className="text-red-500 cursor-pointer"
                    onClick={() => deleteProduct(p.id)}
                  />
                </td> */}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ListProducts;
