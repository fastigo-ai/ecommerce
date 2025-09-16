import React from "react";

const OrderTracking = () => {
  return (
    <section className="bg-white py-8 antialiased md:py-16 mt-16 text-black">
      <div className="mx-auto max-w-screen-xl px-4 2xl:px-0">
        <h2 className="text-xl font-semibold sm:text-2xl">
          Track the Delivery of order 
        </h2>

        <div className="mt-6 sm:mt-8 lg:flex lg:gap-8">
          {/* Product List */}
          <div className="w-full divide-y divide-gray-200 overflow-hidden rounded-lg border border-gray-200 lg:max-w-xl xl:max-w-2xl bg-white">
            {/* Product Items */}
            {[
              {
                img: "https://www.houseofkosha.in/cdn/shop/files/15_66b1112e-d35c-4b6e-8d10-ec5add46ddb0.png?v=1743847160&width=1880",
                name: "PC system All in One APPLE iMac (2023)...",
                quantity: 1,
                price: "₹1,499",
              },
              {
                img: "https://www.houseofkosha.in/cdn/shop/files/15_66b1112e-d35c-4b6e-8d10-ec5add46ddb0.png?v=1743847160&width=1880",
                name: "Restored Apple Watch Series 8 (GPS)...",
                quantity: 2,
                price: "₹598",
              },
              {
                img: "https://www.houseofkosha.in/cdn/shop/files/15_66b1112e-d35c-4b6e-8d10-ec5add46ddb0.png?v=1743847160&width=1880",
                name: "Sony Playstation 5 Digital Edition Console...",
                quantity: 1,
                price: "₹799",
              },
              {
                img: "https://www.houseofkosha.in/cdn/shop/files/15_66b1112e-d35c-4b6e-8d10-ec5add46ddb0.png?v=1743847160&width=1880",
                name: "Xbox Series X Diablo IV Bundle +...",
                quantity: 1,
                price: "₹699",
              },
            //   {
            //     img: "https://flowbite.s3.amazonaws.com/blocks/e-commerce/iphone-light.svg",
            //     name: "APPLE iPhone 15 5G phone, 256GB, Gold",
            //     quantity: 3,
            //     price: "₹2,997",
            //   },
            ].map((item, index) => (
              <div key={index} className="space-y-4 p-6 bg-white">
                <div className="flex items-center gap-6">
                  <img className="h-14 w-14" src={item.img} alt="product" />
                  <span className="min-w-0 flex-1 font-medium text-gray-900 hover:underline">
                    {item.name}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm font-normal text-gray-500">
                    <span className="font-medium text-gray-900">Product ID:</span>{" "}
                    BJ8364850
                  </p>
                  <div className="flex items-center justify-end gap-4">
                    <p className="text-base font-normal text-gray-900">
                      x{item.quantity}
                    </p>
                    <p className="text-xl font-bold leading-tight text-gray-900">
                      {item.price}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* Order Summary */}
            <div className="space-y-4 bg-gray-50 p-6">
              <div className="space-y-2">
                <dl className="flex justify-between">
                  <dt className="text-gray-500">Original price</dt>
                  <dd className="font-medium text-gray-900">₹6,592.00</dd>
                </dl>
                <dl className="flex justify-between">
                  <dt className="text-gray-500">Savings</dt>
                  <dd className="text-base font-medium text-green-600">-₹299.00</dd>
                </dl>
                <dl className="flex justify-between">
                  <dt className="text-gray-500">Store Pickup</dt>
                  <dd className="font-medium text-gray-900">₹99</dd>
                </dl>
                <dl className="flex justify-between">
                  <dt className="text-gray-500">Tax</dt>
                  <dd className="font-medium text-gray-900">₹799</dd>
                </dl>
              </div>
              <dl className="flex justify-between border-t border-gray-200 pt-2">
                <dt className="text-lg font-bold text-gray-900">Total</dt>
                <dd className="text-lg font-bold text-gray-900">₹7,191.00</dd>
              </dl>
            </div>
          </div>

          {/* Order History */}
          <div className="mt-6 grow sm:mt-8 lg:mt-0">
            <div className="space-y-6 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900">Order history</h3>

              <ol className="relative ms-3 border-s border-gray-200">
                {[
                  {
                    date: "24 Nov 2023",
                    status: "Products delivered",
                  },
                  {
                    date: "Today",
                    status: "Products being delivered",
                    current: true,
                  },
                  {
                    date: "23 Nov 2023, 15:15",
                    status: "Products in the courier's warehouse",
                  },
                  {
                    date: "22 Nov 2023, 12:27",
                    status: "Products delivered to the courier - DHL Express",
                  },
                  {
                    date: "19 Nov 2023, 10:47",
                    status: "Payment accepted - VISA Credit Card",
                  },
                  {
                    date: "19 Nov 2023, 10:45",
                    status: (
                      <a
                        href="#"
                        className="text-sm font-medium hover:underline text-blue-600"
                      >
                        Order placed - Receipt #647563
                      </a>
                    ),
                  },
                ].map((event, index) => (
                  <li
                    key={index}
                    className={`mb-10 ms-6 ₹{
                      event.current ? "text-blue-700" : ""
                    }`}
                  >
                    <span
                      className={`absolute -start-3 flex h-6 w-6 items-center justify-center rounded-full ₹{
                        event.current ? "bg-blue-100" : "bg-gray-100"
                      } ring-8 ring-white`}
                    >
                      <svg
                        className="h-4 w-4 text-gray-500"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M5 11.917 9.724 16.5 19 7.5"
                        />
                      </svg>
                    </span>
                    <h4 className="mb-0.5 font-semibold text-base text-gray-900">
                      {event.date}
                    </h4>
                    <p className="text-sm text-gray-500">{event.status}</p>
                  </li>
                ))}
              </ol>

              <div className="gap-4 sm:flex sm:items-center">
                <button
                  type="button"
                  className="w-full rounded-lg border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-900 hover:bg-gray-100"
                >
                  Cancel the order
                </button>
                {/* <a
                  href="#"
                  className="mt-4 flex w-full items-center justify-center rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 sm:mt-0"
                >
                  Order details
                </a> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrderTracking;
