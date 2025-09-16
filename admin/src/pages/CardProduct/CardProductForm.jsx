import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const CardProductForm = () => {
  const [cardProduct, setCardProduct] = useState({
    name: "",
    price: "",
    originalPrice: "",
    category: "",
    image: null,
  });
  const [imagePreview, setImagePreview] = useState(null);
  const navigate = useNavigate();

  const validate = () => {
    if (!cardProduct.name.trim()) return "Name is required";
    if (!cardProduct.price || cardProduct.price <= 0)
      return "Price should be positive";
    if (!cardProduct.category.trim()) return "Category is required";
    if (!cardProduct.image) return "Image is required";
    return null;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCardProduct({ ...cardProduct, [name]: value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setCardProduct({ ...cardProduct, image: file });
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    } else {
      setImagePreview(null);
    }
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  const error = validate();
  if (error) {
    toast.error(error);
    return;
  }

  const formData = new FormData();
  Object.entries(cardProduct).forEach(([key, value]) => {
    formData.append(key, value);
  });

  try {
    const res = await axios.post("http://localhost:5000/api/products", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    toast.success("Product Created! Redirecting...");
    setTimeout(() => {
      navigate(`/product-form/${res.data.productId}/details`);
    }, 1500);
  } catch (err) {
    toast.error(err.response?.data?.message || "Error submitting product");
    console.error(err);
  }
};

  return (
    <div className="max-w-md mx-auto p-4">
      <ToastContainer />
      <h2 className="text-2xl mb-4 font-semibold">Add New Card Product</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={cardProduct.name}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={cardProduct.price}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <input
          type="number"
          name="originalPrice"
          placeholder="Original Price"
          value={cardProduct.originalPrice}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          name="category"
          placeholder="Category"
          value={cardProduct.category}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <input type="file" accept="image/*" onChange={handleImageChange} />
        {imagePreview && (
          <img
            src={imagePreview}
            alt="Preview"
            className="mt-2 max-h-40 object-contain"
          />
        )}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Submit Product
        </button>
      </form>
    </div>
  );
};

export default CardProductForm;
