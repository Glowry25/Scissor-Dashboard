import { BarChart, Bar, XAxis, ResponsiveContainer } from "recharts";

const data = [
  { name: "Jan", progress: 40 },
  { name: "Feb", progress: 60 },
  { name: "Mar", progress: 75 },
  { name: "Apr", progress: 50 },
  { name: "May", progress: 90 },
];

function Charts() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm">
      <h3 className="font-semibold mb-4">Progress Overview</h3>

      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data}>
          <XAxis dataKey="name" stroke="#6B7280" />
          <Bar dataKey="progress" fill="#2563EB" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default Charts;
