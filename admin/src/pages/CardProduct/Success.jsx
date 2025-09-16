import React from 'react';
import { Link } from 'react-router-dom';

const Success = () => {
  return (
    <div className="max-w-md mx-auto p-6 text-center">
      <h1 className="text-3xl font-bold mb-4">Product Added Successfully!</h1>
      <Link
        to="/"
        className="inline-block mt-4 px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
      >
        Go to Home
      </Link>
    </div>
  );
};

export default Success;
