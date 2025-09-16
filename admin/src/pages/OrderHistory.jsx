import React, { useState, useEffect } from "react";
import { Download, Search, Printer, Eye } from "lucide-react";

// Mock Orders Data
const initialOrders = [
  {
    id: 12214,
    orderTime: "4 Sep, 2025 1:06 PM",
    customer: "john deo",
    method: "Cash",
    amount: 172.72,
    status: "Delivered",
  },
  {
    id: 12206,
    orderTime: "4 Sep, 2025 1:05 PM",
    customer: "x x",
    method: "Cash",
    amount: 90.78,
    status: "Pending",
  },
  {
    id: 12215,
    orderTime: "4 Sep, 2025 10:43 AM",
    customer: "Sierra Brooks",
    method: "Cash",
    amount: 470.0,
    status: "Delivered",
  },
  {
    id: 12200,
    orderTime: "3 Sep, 2025 1:03 PM",
    customer: "fsdfsdfdsf sfsfsfd",
    method: "Card",
    amount: 731.96,
    status: "Delivered",
  },
  {
    id: 12213,
    orderTime: "3 Sep, 2025 1:03 PM",
    customer: "Sierra Brooks",
    method: "Cash",
    amount: 1440.78,
    status: "Pending",
  },
];

const statusColors = {
  Delivered: "bg-green-500",
  Pending: "bg-orange-500",
  Processing: "bg-blue-500",
  Cancel: "bg-red-500",
};

const OrderHistory = () => {
  const [orders, setOrders] = useState(initialOrders);
  const [filteredOrders, setFilteredOrders] = useState(initialOrders);

  const [filters, setFilters] = useState({
    search: "",
    status: "",
    method: "",
    startDate: "",
    endDate: "",
  });

  // Handle Filter
  useEffect(() => {
    let data = [...orders];

    // Search by customer
    if (filters.search) {
      data = data.filter((order) =>
        order.customer.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    // Status filter
    if (filters.status) {
      data = data.filter((order) => order.status === filters.status);
    }

    // Method filter
    if (filters.method) {
      data = data.filter((order) => order.method === filters.method);
    }

    // Date filter
    if (filters.startDate && filters.endDate) {
      const start = new Date(filters.startDate);
      const end = new Date(filters.endDate);

      data = data.filter((order) => {
        const orderDate = new Date(order.orderTime);
        return orderDate >= start && orderDate <= end;
      });
    }

    setFilteredOrders(data);
  }, [filters, orders]);

  // Update Status
  const handleStatusChange = (id, newStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === id ? { ...order, status: newStatus } : order
      )
    );
  };

  // Download CSV
  const downloadCSV = () => {
    const csvRows = [
      ["Invoice No", "Order Time", "Customer", "Method", "Amount", "Status"],
      ...orders.map((o) => [
        o.id,
        o.orderTime,
        o.customer,
        o.method,
        o.amount,
        o.status,
      ]),
    ];

    const csvContent =
      "data:text/csv;charset=utf-8," +
      csvRows.map((row) => row.join(",")).join("\n");

    const link = document.createElement("a");
    link.href = csvContent;
    link.download = "orders.csv";
    link.click();
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-semibold mb-4">Orders</h2>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl shadow mb-6 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 items-center">
        <input
          type="text"
          placeholder="Search by Customer Name"
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          className="border p-2 rounded-xl w-full"
        />

        <select
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          className="border p-2 rounded-xl"
        >
          <option value="">Status</option>
          <option value="Delivered">Delivered</option>
          <option value="Pending">Pending</option>
          <option value="Processing">Processing</option>
          <option value="Cancel">Cancel</option>
        </select>

        <select
          value={filters.method}
          onChange={(e) => setFilters({ ...filters, method: e.target.value })}
          className="border p-2 rounded-xl"
        >
          <option value="">Method</option>
          <option value="Cash">Cash</option>
          <option value="Card">Card</option>
        </select>

        <input
          type="date"
          value={filters.startDate}
          onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
          className="border p-2 rounded-xl"
        />

        <input
          type="date"
          value={filters.endDate}
          onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
          className="border p-2 rounded-xl"
        />

        <button
          onClick={downloadCSV}
          className="bg-green-600 text-white px-4 py-2 rounded-xl flex items-center gap-2"
        >
          <Download size={18} /> Download All Orders
        </button>
      </div>

      {/* Table */}
      <div className="bg-white p-4 rounded-lg shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-left">
              <th className="p-2">ID</th>
              <th className="p-2">ORDER TIME</th>
              <th className="p-2">CUSTOMER NAME</th>
              <th className="p-2">METHOD</th>
              <th className="p-2">AMOUNT</th>
              <th className="p-2">STATUS</th>
              <th className="p-2">ACTION</th>
              {/* <th className="p-2">INVOICE</th> */}
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((order) => (
              <tr key={order.id} className="border-b">
                <td className="p-2 font-semibold">{order.id}</td>
                <td className="p-2">{order.orderTime}</td>
                <td className="p-2">{order.customer}</td>
                <td className="p-2 font-medium">{order.method}</td>
                <td className="p-2 font-medium">₹{order.amount.toFixed(2)}</td>
                <td className="p-2">
                  <span
                    className={`text-white text-xs px-2 py-1 rounded ${statusColors[order.status]}`}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="p-2">
                  <select
                    value={order.status}
                    onChange={(e) =>
                      handleStatusChange(order.id, e.target.value)
                    }
                    className="border p-1 rounded"
                  >
                    <option>Delivered</option>
                    <option>Pending</option>
                    <option>Processing</option>
                    <option>Cancel</option>
                  </select>
                </td>
                {/* <td className="p-2 flex gap-2">
                  <button className="p-2 bg-gray-200 rounded">
                    <Eye size={16} />
                  </button>
                  <button className="p-2 bg-gray-200 rounded">
                    <Printer size={16} />
                  </button>
                </td> */}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderHistory;
