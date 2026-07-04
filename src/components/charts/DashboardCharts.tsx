import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { Asset } from "../../types";

const palette = ["#0f766e", "#f97316", "#2563eb", "#e11d48", "#7c3aed", "#16a34a"];

export function StatusChart({ assets }: { assets: Asset[] }) {
  const data = Object.entries(assets.reduce<Record<string, number>>((acc, asset) => ({ ...acc, [asset.status]: (acc[asset.status] ?? 0) + 1 }), {})).map(([name, value]) => ({ name, value }));
  return (
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" innerRadius={58} outerRadius={92} paddingAngle={3}>
          {data.map((_, index) => <Cell key={index} fill={palette[index % palette.length]} />)}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function CategoryChart({ assets }: { assets: Asset[] }) {
  const data = Object.entries(assets.reduce<Record<string, number>>((acc, asset) => ({ ...acc, [asset.category]: (acc[asset.category] ?? 0) + 1 }), {})).map(([name, value]) => ({ name, value }));
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" opacity={0.18} />
        <XAxis dataKey="name" tick={{ fontSize: 11 }} />
        <YAxis allowDecimals={false} />
        <Tooltip />
        <Bar dataKey="value" radius={[8, 8, 0, 0]} fill="#0f766e" />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function ValueTrend() {
  const data = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"].map((month, index) => ({ month, value: 180000 + index * 18500 + (index % 2) * 9200, maintenance: 4200 + index * 680 }));
  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" opacity={0.18} />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Line dataKey="value" stroke="#0f766e" strokeWidth={3} dot={false} />
        <Line dataKey="maintenance" stroke="#f97316" strokeWidth={3} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}
