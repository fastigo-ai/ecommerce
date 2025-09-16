import { useState } from "react";
import { useCart } from "../CartContext";

const Checkout = () => {
  const [savedAddress, setSavedAddress] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [country, setCountry] = useState("United States");
  const [city, setCity] = useState("San Francisco");
  const [saveAddress, setSaveAddress] = useState(false);
  const [submittedAddress, setSubmittedAddress] = useState(null);

  const { cartItems } = useCart();
  const storePickup = 49;

  // Calculate prices
  const Price = cartItems.reduce(
    (total, item) =>
      total + (item.originalPrice || item.price) * item.quantity,
    0
  );

  const discountedPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const savings = Price - discountedPrice;
  const tax = (discountedPrice + storePickup) * 0.18;
  const total = discountedPrice + storePickup + tax;

  const handleSubmit = (e) => {
    e.preventDefault();

    const addressData = {
      savedAddress,
      firstName,
      lastName,
      phone,
      shippingAddress,
      country,
      city,
      saveAddress,
    };

    setSubmittedAddress(addressData);
    alert("Address saved successfully!");
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 mt-20 text-gray-900 bg-white min-h-screen">
      <h1 className="text-2xl font-semibold mb-6">Checkout</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Section - Address Form */}
        <div className="lg:col-span-2 space-y-8">
          <form
            onSubmit={handleSubmit}
            className="bg-gray-100 p-6 rounded-lg space-y-6 shadow"
          >
            <h2 className="text-lg font-semibold mb-4">Address Information</h2>

            <div>
              <label className="block mb-1 text-sm font-medium">Saved Address</label>
              <select
                value={savedAddress}
                onChange={(e) => setSavedAddress(e.target.value)}
                className="w-full bg-white border border-gray-300 rounded px-3 py-2"
              >
                <option value="">Choose one of your saved addresses</option>
                <option value="home">Home Address</option>
                <option value="work">Work Address</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First name*"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="bg-white border border-gray-300 rounded px-3 py-2"
                required
              />
              <input
                type="text"
                placeholder="Last name*"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="bg-white border border-gray-300 rounded px-3 py-2"
                required
              />
            </div>

            <input
              type="tel"
              placeholder="Phone Number*"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="bg-white border border-gray-300 rounded px-3 py-2 w-full"
              required
            />

            <textarea
              placeholder="Shipping Address*"
              value={shippingAddress}
              onChange={(e) => setShippingAddress(e.target.value)}
              rows={3}
              className="bg-white border border-gray-300 rounded px-3 py-2 w-full"
              required
            />

            <div className="grid grid-cols-2 gap-4">
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="bg-white border border-gray-300 rounded px-3 py-2"
                required
              >
                <option value="United States">United States</option>
                <option value="Canada">Canada</option>
                <option value="UK">UK</option>
              </select>

              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="bg-white border border-gray-300 rounded px-3 py-2"
                required
              >
                <option value="San Francisco">San Francisco</option>
                <option value="New York">New York</option>
                <option value="Los Angeles">Los Angeles</option>
              </select>
            </div>

            <label className="flex items-center space-x-2 text-sm mt-2">
              <input
                type="checkbox"
                checked={saveAddress}
                onChange={() => setSaveAddress(!saveAddress)}
                className="accent-blue-600"
              />
              <span>Save the data in the address list</span>
            </label>

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white rounded px-6 py-2 font-semibold mt-4"
            >
              Save Address
            </button>
          </form>

          {submittedAddress && (
            <div className="bg-green-100 text-green-800 p-4 rounded-lg">
              <h3 className="font-bold mb-2">Saved Address:</h3>
              <pre className="text-sm">{JSON.stringify(submittedAddress, null, 2)}</pre>
            </div>
          )}
        </div>

        {/* Right Section - Cart Summary */}
        <div className="bg-gray-100 p-6 rounded-lg space-y-6 text-gray-900 shadow">
          {cartItems.map((item) => (
            <div
              key={item._id}
              className="flex items-center border-b border-gray-300 pb-4 last:border-b-0"
            >
              <div className="flex-shrink-0 w-20 h-20 bg-gray-200 rounded-md mr-4 flex items-center justify-center text-sm text-gray-500">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded"
                />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold">{item.name}</p>
                <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                <div className="flex items-center gap-2 text-sm mt-1">
                  <span className="text-black font-semibold">₹{item.price}</span>
                  {item.originalPrice && item.originalPrice > item.price && (
                    <span className="line-through text-gray-500 text-xs">
                      ₹{item.originalPrice}
                    </span>
                  )}
                </div>
              </div>
              <div className="font-semibold">
                ₹{(item.price * item.quantity).toLocaleString()}
              </div>
            </div>
          ))}

          {/* Cart Summary */}
          <div className="border-t border-gray-300 pt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Price</span>
              <span>₹{Price.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-green-600">
              <span>Savings</span>
              <span>-₹{savings.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Store Pickup</span>
              <span>₹{storePickup.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax (18%)</span>
              <span>₹{tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-semibold text-lg">
              <span>Total</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
          </div>

          <button className="w-full bg-blue-600 hover:bg-blue-700 rounded py-3 text-white font-semibold">
            Continue to payment
          </button>

          <p className="text-center text-xs text-gray-500">
            or{" "}
            <a href="/" className="underline hover:text-gray-700">
              Return to Shopping →
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
