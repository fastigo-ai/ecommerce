// src/components/ProductCard.jsx

import React, { useState } from "react";
import {  FaShoppingBag } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
// import AddCardButton from "../../components/ui/AddCardButton";
// import {  FaShoppingBag } from "react-icons/fa";

const ProductCard = ({ sectionName }) => {
  const navigate = useNavigate();

  // Static product data (locally within component)
  const [productList] = useState([
    {
      _id: "12345",
      name: "Stylish T-Shirt",
      price: 799,
      originalPrice: 999,
      category: "Clothing",
      image:
        "https://www.houseofkosha.in/cdn/shop/files/15_66b1112e-d35c-4b6e-8d10-ec5add46ddb0.png?v=1743847160&width=1880",
    },
    {
      _id: "12346",
      name: "Classic Tote Bag",
      price: 199,
      originalPrice: 249,
      category: "Tote",
      image:
        "https://www.houseofkosha.in/cdn/shop/files/15_66b1112e-d35c-4b6e-8d10-ec5add46ddb0.png?v=1743847160&width=1880",
    },
    {
      _id: "12347",
      name: "Mini Crossbody Bag",
      price: 149,
      originalPrice: 179,
      category: "Crossbody",
      image:
        "https://www.houseofkosha.in/cdn/shop/files/15_66b1112e-d35c-4b6e-8d10-ec5add46ddb0.png?v=1743847160&width=1880",
    },
    {
      _id: "12348",
      name: "Elegant Shoulder Bag",
      price: 229,
      originalPrice: 289,
      category: "Shoulder",
      image:
        "https://www.houseofkosha.in/cdn/shop/files/15_66b1112e-d35c-4b6e-8d10-ec5add46ddb0.png?v=1743847160&width=1880",
    },
  ]);

  const handleCardClick = (productId) => {
    navigate(`/product/${productId}`);
  };

  

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-center text-xl font-bold mb-6">{sectionName}</h2>

      {/* Scrollable Card Container */}
      <div className="flex gap-6 justify-between overflow-x-auto pb-4 scrollbar-hide">
        {productList.map((product) => (
          <div
            key={product._id}
            onClick={() => handleCardClick(product._id)}
            className="w-[270px] sm:min-w-0 flex-shrink-0 group rounded-lg shadow hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer bg-white"
          >
            {/* Image Section */}
            <div
              className="relative aspect-square overflow-hidden"
              onMouseEnter={() => (product.hover = true)}
              onMouseLeave={() => (product.hover = false)}
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

             

              {/* Quick Add Button */}
              <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-full bg-black text-white py-2 rounded-md flex items-center justify-center">
                  <button className=" cursor-pointer  rounded-md flex items-center justify-center">
                          <FaShoppingBag className="mr-2" />
                          Add Cart
                        </button>
                </div>
              </div>
            </div>

            {/* Product Info */}
            <div className="p-4">
              <span className="inline-block text-xs font-medium text-gray-500 border rounded-full px-2 py-0.5 mb-2">
                {product.category}
              </span>
              <h3 className="font-serif text-base text-gray-800">
                {product.name}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <span className="font-semibold text-black">
                  ₹{product.price}
                </span>
                {product.originalPrice && (
                  <span className="line-through text-gray-400 text-sm">
                    ₹{product.originalPrice}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductCard;
