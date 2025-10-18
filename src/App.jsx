import "./App.css";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

function App() {
  const data = [
    { name: "Jan", price: 120 },
    { name: "Feb", price: 132 },
    { name: "Mar", price: 101 },
    { name: "Apr", price: 134 },
    { name: "May", price: 90 },
    { name: "Jun", price: 150 },
  ];

  return (
    <div
      style={{
        width: "100%",
        height: "400px",
        background: "#f9fafb",
        padding: "20px",
      }}
    >
      <h2 style={{ textAlign: "center" }}>Monthly Price Trend</h2>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotype"
            dataKey="price"
            stroke="yellow"
            strokeWidth={2}
            dot={{ r: 5, fill: "green" }}
            activeDot={{ r: 8, fill: "red" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default App;
