import React from "react";
import {  FaShoppingBag } from "react-icons/fa";


const AddCardButton = () => {
  return (
    <div >
      <button className=" cursor-pointer  rounded-md flex items-center justify-center">
        <FaShoppingBag className="mr-2" />
        Add Cart
      </button>
    </div>
  );
};

export default AddCardButton;
