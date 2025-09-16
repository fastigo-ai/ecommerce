import { useState, useEffect, useRef } from "react";
import { Menu, X, Search, ShoppingBag, User } from "lucide-react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useCart } from "../CartContext"; // adjust the path if needed

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef(null);
  const navigate = useNavigate();
  const { setCartItems } = useCart();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const menuItems = [
    { name: "Collection", path: "/product" },
    { name: "New Arrival", path: "/new-arrival" },
    { name: "Handbags", path: "/handbags" },
    { name: "Our Story", path: "/our-story" },
    { name: "Celebrities", path: "/Celebrities" },
  ];
  const cartItems = [
    {
      _id: "12345",
      name: "Stylish T-Shirt",
      price: 799,
      originalPrice: 999,
      category: "Clothing",
      image:
        "https://www.houseofkosha.in/cdn/shop/files/15_66b1112e-d35c-4b6e-8d10-ec5add46ddb0.png?v=1743847160&width=1880",
      quantity: 1,
    },
    {
      _id: "12346",
      name: "Stylish T-Shirt",
      price: 799,
      originalPrice: 999,
      category: "Clothing",
      image:
        "https://www.houseofkosha.in/cdn/shop/files/15_66b1112e-d35c-4b6e-8d10-ec5add46ddb0.png?v=1743847160&width=1880",
      quantity: 1,
    },
    {
      _id: "12347",
      name: "Stylish T-Shirt",
      price: 799,
      originalPrice: 999,
      category: "Clothing",
      image:
        "https://www.houseofkosha.in/cdn/shop/files/15_66b1112e-d35c-4b6e-8d10-ec5add46ddb0.png?v=1743847160&width=1880",
      quantity: 1,
    },
  ];

  return (
    <>
      {/* Navbar */}
      <nav
        className={`w-full fixed top-0 left-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white shadow-md" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10 py-4">
          {/* Left Contact */}
          <div className="hidden md:flex items-center">
            <Link
              to="/contact"
              className="text-gray-800 font-medium hover:underline"
            >
              Contact
            </Link>
          </div>

          {/* Logo Center */}
          <Link to="/" className="flex justify-center items-center">
            <div className="flex flex-col items-center justify-center text-center space-y-1">
              <h1 className="text-4xl font-serif">SINNORA</h1>
              <span className="text-sm tracking-wide">EMBRACE YOUR STYLE</span>
            </div>
          </Link>

          {/* Right Icons */}
          <div className="flex items-center gap-6 relative">
            {/* Search Section */}
            <div className="flex items-center gap-2" ref={searchRef}>
              {!searchOpen && (
                <Search
                  className="w-5 h-5 cursor-pointer text-gray-800"
                  onClick={() => setSearchOpen(true)}
                />
              )}
              {searchOpen && (
                <div className="flex items-center border border-gray-300 rounded-full bg-white px-3 py-1 w-64">
                  <Search className="w-4 h-4 text-gray-500" />
                  <input
                    type="text"
                    placeholder="Search..."
                    className="ml-2 w-full bg-transparent outline-none placeholder-gray-400 text-sm"
                  />
                  <button
                    onClick={() => setSearchOpen(false)}
                    className="text-gray-400 hover:text-black"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* User Icon with Dropdown */}
            <div className="relative" ref={userMenuRef}>
              <User
                className="w-5 h-5 cursor-pointer"
                onClick={() => setUserMenuOpen((prev) => !prev)}
              />
              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-300 rounded shadow-md z-50">
                  <ul className="flex flex-col p-4 text-sm text-gray-800 space-y-2">
                    <li>
                      <Link
                        to="/login"
                        onClick={() => setUserMenuOpen(false)}
                        className="hover:underline"
                      >
                        Sign In
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/check-out"
                        onClick={() => setUserMenuOpen(false)}
                        className="hover:underline"
                      >
                        My Account
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/order"
                        onClick={() => setUserMenuOpen(false)}
                        className="hover:underline"
                      >
                        Orders
                      </Link>
                    </li>
                  </ul>
                </div>
              )}
            </div>

            {/* Shopping Cart Icon */}
            <ShoppingBag
              className="w-5 h-5 cursor-pointer"
              onClick={() => setCartOpen(true)}
            />

            {/* Menu Toggle Button */}
            <button onClick={() => setMenuOpen(true)}>
              <Menu className="w-6 h-6 cursor-pointer" />
            </button>
          </div>
        </div>
      </nav>

      {/* Offcanvas Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-2/3 lg:w-1/3 bg-white shadow-lg z-[100] transform transition-transform duration-300 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Close Button */}
        <div className="flex justify-end p-4">
          <button onClick={() => setMenuOpen(false)}>
            <X className="w-10 h-10 p-2 text-gray-800 cursor-pointer hover:bg-black hover:rounded-full hover:text-white" />
          </button>
        </div>

        {/* Menu Items */}
        <ul className="flex flex-col gap-8 px-12 py-4 font-medium font-serif tracking-wide">
          {menuItems.map((item, index) => (
            <li key={index}>
              <Link
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className="block hover:underline"
              >
                {item.name}
              </Link>
            </li>
          ))}
          <li>
            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="block hover:underline"
            >
              Contact
            </Link>
          </li>
        </ul>
      </div>

      {/* Background Overlay for Menu */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}

      {/* Shopping Cart Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-2/3 lg:w-1/3 bg-white shadow-lg z-[100] transform transition-transform duration-300 ${
          cartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Close Button */}
        <div className="flex justify-end p-4">
          <button onClick={() => setCartOpen(false)}>
            <X className="w-10 h-10 p-2 text-gray-800 cursor-pointer hover:bg-black hover:rounded-full hover:text-white" />
          </button>
        </div>

        {/* Cart Content */}
        <div className="px-6 py-4 space-y-4">
          <h2 className="text-lg font-semibold border-b pb-2">Your Cart</h2>

          {/* Sample Cart Item */}
          {/* Cart Items */}
          {cartItems.map((item) => (
            <div
              key={item._id}
              className="flex items-center border-b pb-4 mb-4 space-x-4"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-cover rounded"
              />
              <div className="flex flex-col flex-1">
                <p className="font-medium text-sm">{item.name}</p>
                <div className="flex items-center gap-2 text-sm mt-1">
                  <span className="text-black font-semibold">
                    ₹{item.price}
                  </span>
                  {item.originalPrice > item.price && (
                    <span className="line-through text-gray-500 text-xs">
                      ₹{item.originalPrice}
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-500 mt-1">
                  Qty: {item.quantity}
                </p>
              </div>
              <span className="font-semibold text-sm">
                ₹{item.price * item.quantity}
              </span>
            </div>
          ))}

          {/* Cart Total */}
          <div className="mt-4 border-t pt-4">
            <p className="font-semibold flex justify-between">
              <span>Total:</span>
              <span>
                ₹
                {cartItems.reduce(
                  (total, item) => total + item.price * item.quantity,
                  0
                )}
              </span>
            </p>
            <button
              onClick={() => {
                setCartItems(cartItems); // Send data to context
                setCartOpen(false);
                setTimeout(() => {
                  navigate("/check-out");
                }, 300);
              }}
              className="mt-4 w-full bg-black text-white py-2 rounded hover:bg-gray-800"
            >
              Checkout
            </button>
          </div>
        </div>
      </div>

      {/* Background Overlay for Cart */}
      {cartOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setCartOpen(false)}
        ></div>
      )}
    </>
  );
};

export default Header;
