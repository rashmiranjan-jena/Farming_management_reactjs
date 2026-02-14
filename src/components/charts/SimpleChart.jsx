import React from 'react'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend)

export default function SimpleChart({ labels = [], data = [], label = 'Series' }) {
  const chartData = {
    labels,
    datasets: [
      {
        label,
        data,
        borderColor: 'rgba(59,130,246,1)',
        backgroundColor: 'rgba(59,130,246,0.2)',
      },
    ],
  }

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded shadow-sm border dark:border-gray-700">
      <Line data={chartData} />
    </div>
  )
}
