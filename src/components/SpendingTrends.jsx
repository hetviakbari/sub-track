// SpendingTrends.js
import React, { useMemo } from "react";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import "./SpendingTrends.css";

const SpendingTrends = ({ subscriptions }) => {
  // prepare chart data
  const chartData = useMemo(() => {
    const monthlyTotals = {};

    subscriptions.forEach((sub) => {
      // use nextPayment or startDate
      const date = new Date(sub.nextPayment || sub.startDate);
      const month = date.toLocaleString("default", { month: "short" });

      if (!monthlyTotals[month]) {
        monthlyTotals[month] = 0;
      }
      monthlyTotals[month] += parseFloat(sub.price);
    });

    // convert object -> array for recharts
    return Object.entries(monthlyTotals).map(([month, total]) => ({
      month,
      total,
    }));
  }, [subscriptions]);

  return (
    <div className="spending-trends">
      <h3 className="title">Spending Trends</h3>
      <p className="subtitle">Your monthly subscription expenses</p>

      <div className="chart-wrapper">
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="total" stroke="#3b82f6" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SpendingTrends;
