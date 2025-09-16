import React, { useState } from "react";

const ProductDetailsDropdown = ({ product }) => {
  // State to track which dropdown is open. 'description' is open by default.
  const [openDropdown, setOpenDropdown] = useState("description");

  // If there's no product data, don't render anything
  if (!product) {
    return null;
  }

  // Define the content for each dropdown section using the 'product' prop
  const dropdownItems = [
    {
      id: "description",
      label: "Description",
      content: (
        <p className="text-start">
          {product.tagline || "A premium handcrafted product designed for the modern lifestyle, blending durability and elegance."}
        </p>
      ),
    },
    {
      id: "reviews",
      label: `Reviews (${product.reviewCount || 0})`,
      content: (
        <div>
          <p className="mb-2 font-semibold">
            Overall Rating: {product.rating || "N/A"} ★
          </p>
          <ul className="space-y-2">
            {/* You would map over actual product reviews here */}
            <li>⭐️⭐️⭐️⭐️⭐️ Amazing quality and design!</li>
            <li>⭐️⭐️⭐️⭐️ Perfect size and very comfortable.</li>
          </ul>
        </div>
      ),
    },
    {
      id: "specs",
      label: "Specifications",
      content: (
        <ul className="list-disc list-inside">
          {/* Example of using product specs if they exist */}
          <li>Material: {product.material || "Premium Vegan Leather"}</li>
          <li>Dimensions: {product.dimensions || "30cm x 20cm x 10cm"}</li>
          <li>Weight: {product.weight || "0.8kg"}</li>
          <li>Warranty: {product.warranty || "1 Year"}</li>
        </ul>
      ),
    },
  ];

  // Function to toggle the dropdowns
  const handleDropdownClick = (id) => {
    setOpenDropdown(openDropdown === id ? null : id);
  };

  return (
    <div className="mx-auto px-4">
      <div className=" rounded-lg">
        {dropdownItems.map((item, index) => (
          <div
            key={item.id}
            className={`border-b last:border-b-0 ${
              index === 0 ? "rounded-t-lg" : ""
            } ${index === dropdownItems.length - 1 ? "rounded-b-lg" : ""}`}
          >
            {/* Dropdown Header Button */}
            <button
              onClick={() => handleDropdownClick(item.id)}
              className="w-full flex justify-between items-center p-4 text-left font-medium text-gray-800 hover:bg-gray-100 transition-colors"
            >
              <span>{item.label}</span>
              <svg
                className={`w-5 h-5 transition-transform transform ${
                  openDropdown === item.id ? "rotate-180" : ""
                }`}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>

            {/* Dropdown Content */}
            {openDropdown === item.id && (
              <div className="p-4 bg-white text-gray-700">{item.content}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductDetailsDropdown;