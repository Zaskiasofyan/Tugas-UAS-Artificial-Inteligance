'use client';

import React from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface ChartProps {
  data: any[];
  type: 'line' | 'bar' | 'pie';
  dataKey?: string;
  xAxisKey?: string;
  colors?: string[];
}

const COLORS = ['#6C63FF', '#00D4FF', '#FF6B6B', '#FFD166', '#06D6A0'];

export const LineChartComponent: React.FC<ChartProps> = ({
  data,
  dataKey = 'value',
  xAxisKey = 'name',
  colors = COLORS,
}) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1A2649" />
        <XAxis dataKey={xAxisKey} stroke="#888" />
        <YAxis stroke="#888" />
        <Tooltip contentStyle={{ backgroundColor: '#0E1330', border: '1px solid #1A2649' }} />
        <Legend />
        <Line
          type="monotone"
          dataKey={dataKey}
          stroke={colors[0]}
          strokeWidth={2}
          dot={{ fill: colors[0], r: 4 }}
          activeDot={{ r: 6 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export const BarChartComponent: React.FC<ChartProps> = ({
  data,
  dataKey = 'value',
  xAxisKey = 'name',
  colors = COLORS,
}) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1A2649" />
        <XAxis dataKey={xAxisKey} stroke="#888" />
        <YAxis stroke="#888" />
        <Tooltip contentStyle={{ backgroundColor: '#0E1330', border: '1px solid #1A2649' }} />
        <Legend />
        <Bar dataKey={dataKey} fill={colors[0]} radius={[8, 8, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
};

export const PieChartComponent: React.FC<ChartProps> = ({
  data,
  dataKey = 'value',
  colors = COLORS,
}) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
          outerRadius={80}
          fill="#8884d8"
          dataKey={dataKey}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
          ))}
        </Pie>
        <Tooltip contentStyle={{ backgroundColor: '#0E1330', border: '1px solid #1A2649' }} />
      </PieChart>
    </ResponsiveContainer>
  );
};
