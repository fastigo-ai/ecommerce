import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const Dashboard = () => {
  // Dummy data
  const weeklySales = [
    { date: "2025-08-28", sales: 1300 },
    { date: "2025-08-31", sales: 2800 },
    { date: "2025-09-01", sales: 200 },
    { date: "2025-09-02", sales: 900 },
    { date: "2025-09-03", sales: 1200 },
    { date: "2025-09-04", sales: 700 },
  ];

  const bestSelling = [
    { name: "Head Shoulders Shampoo", value: 400 },
    { name: "Pantene hair-care", value: 300 },
    { name: "Dark & Lovely Conditioner", value: 300 },
    { name: "Mint", value: 200 },
  ];

  const COLORS = ["#00C49F", "#FF8042", "#8884d8", "#0088FE"];

  const recentOrders = [
    {
      id: 1,
      orderTime: "4 Sep, 2025 1:06 PM",
      customer: "Name 1",
      method: "Cash",
      amount: "172.72",
      status: "Delivered",
    },
    {
      id: 2,
      orderTime: "4 Sep, 2025 1:05 PM",
      customer: "Name 2",
      method: "UPI",
      amount: "90.78",
      status: "Pending",
    },
    {
      id: 3,
      orderTime: "4 Sep, 2025 1:05 PM",
      customer: "Name 2",
      method: "credit",
      amount: "90.78",
      status: "Pending",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Stats */}
      <h1 className="text-2xl font-bold">Dashboard Overview</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-green-600 text-white p-4 rounded-lg shadow">
          <h2>Today Orders</h2>
          <p className="text-2xl font-bold">₹642.72</p>
          {/* <small>Cash: $642.72 | Card: $0.00 | Credit: $0.00</small> */}
        </div>
        <div className="bg-orange-500 text-white p-4 rounded-lg shadow">
          <h2>Yesterday Orders</h2>
          <p className="text-2xl font-bold">₹1201.96</p>
          {/* <small>Cash: $470 | Card: $731.96 | Credit: $0.00</small> */}
        </div>
        <div className="bg-blue-500 text-white p-4 rounded-lg shadow">
          <h2>This Month</h2>
          <p className="text-2xl font-bold">₹2802.00</p>
        </div>
        <div className="bg-teal-600 text-white p-4 rounded-lg shadow">
          <h2>Last Month</h2>
          <p className="text-2xl font-bold">₹10948.87</p>
        </div>
        <div className="bg-green-700 text-white p-4 rounded-lg shadow">
          <h2>All-Time Sales</h2>
          <p className="text-2xl font-bold">₹1048465.80</p>
        </div>
      </div>

      {/* Middle Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow text-center">
          <h2>Total Orders</h2>
          <p className="text-2xl font-bold">1147</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow text-center">
          <h2>Orders Pending</h2>
          <p className="text-2xl font-bold text-red-600">17</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow text-center">
          <h2>Orders Processing</h2>
          <p className="text-2xl font-bold">3</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow text-center">
          <h2>Orders Delivered</h2>
          <p className="text-2xl font-bold text-green-600">27</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="font-bold mb-4">Weekly Sales</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weeklySales}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="sales" stroke="#00C49F" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="font-bold mb-4">Best Selling Products</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={bestSelling}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={120}
                dataKey="value"
              >
                {bestSelling.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white p-4 rounded-lg shadow">
        <h2 className="font-bold mb-4">Recent Orders</h2>
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2 text-left">Invoice No</th>
              <th className="p-2 text-left">Order Time</th>
              <th className="p-2 text-left">Customer</th>
              <th className="p-2 text-left">Method</th>
              <th className="p-2 text-left">Amount</th>
              <th className="p-2 text-left">Status</th>
              <th className="p-2 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.map((order) => (
              <tr key={order.id} className="border-t">
                <td className="p-2">{order.id}</td>
                <td className="p-2">{order.orderTime}</td>
                <td className="p-2">{order.customer}</td>
                <td className="p-2">{order.method}</td>
                <td className="p-2">₹{order.amount}</td>
                <td className="p-2">
                  <span
                    className={`px-2 py-1 rounded text-white text-sm ${
                      order.status === "Delivered" ? "bg-green-500" : "bg-orange-500"
                    }`}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="p-2">
                  <select
                    defaultValue={order.status}
                    className="border rounded px-2 py-1 text-sm"
                  >
                    <option>Delivered</option>
                    <option>Pending</option>
                    <option>Processing</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
