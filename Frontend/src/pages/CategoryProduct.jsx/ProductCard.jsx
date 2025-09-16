import React from "react";
// import AddCardButton from "../../components/ui/AddCardButton";
import { FaShoppingBag } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
   const handleCardClick = (productId) => {
    navigate(`/product/${productId}`);
  };

  
  return (
    <div onClick={() => handleCardClick(product._id)} className="group rounded-lg shadow hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer bg-white">
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-full bg-black text-white py-2 rounded-md flex items-center justify-center">
            <button className=" cursor-pointer  rounded-md flex items-center justify-center">
              <FaShoppingBag className="mr-2" />
              Add Cart
            </button>
          </div>
        </div>
      </div> 

      <div className="p-4">
        <span className="inline-block text-xs font-medium text-gray-500 border rounded-full px-2 py-0.5 mb-2">
          {product.category}
        </span>
        <h3 className="font-serif text-base text-gray-800">{product.name}</h3>
        <div className="flex items-center gap-2 mt-1">
          <span className="font-semibold text-black">₹{product.price}</span>
          <span className="line-through text-gray-400 text-sm">
            ₹{product.originalPrice}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
