import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';

const CardProductIdForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    tagline: '',
    rating: '',
    category: '',
    reviewCount: '',
    offerBadge: '',
    price: '',
    originalPrice: '',
    discount: '',
    images: [],
    colors: [],
    sizes: []
  });

  const validate = () => {
    if (!formData.name.trim()) return 'Product Name is required';
    if (!formData.price || formData.price <= 0) return 'Price should be positive';
    // Add more validations as needed
    return null;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleArrayChange = (name, value) => {
    setFormData({ ...formData, [name]: value.split(',').map(s => s.trim()).filter(Boolean) });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const error = validate();
    if (error) {
      toast.error(error);
      return;
    }
    try {
      await axios.post(`http://localhost:5000/api/products/${id}`, formData);
      toast.success('Product details saved!');
      setTimeout(() => {
        navigate('/success');
      }, 1500);
    } catch (err) {
      toast.error('Error saving product details');
      console.error(err);
    }
  };

  return (
    <div className="max-w-md mx-auto p-4">
      <ToastContainer />
      <h2 className="text-2xl mb-4 font-semibold">Add Product Details</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="name" placeholder="Product Name" onChange={handleChange} className="w-full p-2 border rounded" />
        <input name="tagline" placeholder="Tagline" onChange={handleChange} className="w-full p-2 border rounded" />
        <input name="rating" type="number" step="0.1" placeholder="Rating" onChange={handleChange} className="w-full p-2 border rounded" />
        <input name="category" placeholder="Category" onChange={handleChange} className="w-full p-2 border rounded" />
        <input name="reviewCount" type="number" placeholder="Review Count" onChange={handleChange} className="w-full p-2 border rounded" />
        <input name="offerBadge" placeholder="Offer Badge" onChange={handleChange} className="w-full p-2 border rounded" />
        <input name="price" type="number" placeholder="Price" onChange={handleChange} className="w-full p-2 border rounded" />
        <input name="originalPrice" type="number" placeholder="Original Price" onChange={handleChange} className="w-full p-2 border rounded" />
        <input name="discount" type="number" placeholder="Discount (%)" onChange={handleChange} className="w-full p-2 border rounded" />
        <input
          name="images"
          placeholder="Images (comma separated URLs)"
          onChange={(e) => handleArrayChange('images', e.target.value)}
          className="w-full p-2 border rounded"
        />
        <input
          name="colors"
          placeholder="Colors (comma separated)"
          onChange={(e) => handleArrayChange('colors', e.target.value)}
          className="w-full p-2 border rounded"
        />
        <input
          name="sizes"
          placeholder="Sizes (comma separated)"
          onChange={(e) => handleArrayChange('sizes', e.target.value)}
          className="w-full p-2 border rounded"
        />
        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
        >
          Save Details
        </button>
      </form>
    </div>
  );
};

export default CardProductIdForm;
