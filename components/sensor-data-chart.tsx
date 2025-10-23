"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

export function SensorDataChart() {
  // Sample data for the chart
  const data = [
    {
      name: "Mon",
      temperature: 22,
      moisture: 65,
      light: 80,
      humidity: 60,
    },
    {
      name: "Tue",
      temperature: 23,
      moisture: 68,
      light: 75,
      humidity: 62,
    },
    {
      name: "Wed",
      temperature: 25,
      moisture: 70,
      light: 82,
      humidity: 65,
    },
    {
      name: "Thu",
      temperature: 24.5,
      moisture: 72,
      light: 78,
      humidity: 63,
    },
    {
      name: "Fri",
      temperature: 23.8,
      moisture: 69,
      light: 80,
      humidity: 64,
    },
    {
      name: "Sat",
      temperature: 24.2,
      moisture: 67,
      light: 85,
      humidity: 66,
    },
    {
      name: "Sun",
      temperature: 24.5,
      moisture: 68,
      light: 82,
      humidity: 65,
    },
  ]

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="temperature" stroke="#ef4444" activeDot={{ r: 8 }} />
          <Line type="monotone" dataKey="moisture" stroke="#3b82f6" />
          <Line type="monotone" dataKey="light" stroke="#eab308" />
          <Line type="monotone" dataKey="humidity" stroke="#14b8a6" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
