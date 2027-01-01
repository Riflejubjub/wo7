
'use client';

import { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

type MovieData = {
  yr: number;
  avg_opening: string;
  max_opening: string;
  min_opening: string;
  overall_avg: string;
};

export default function LineChart02() {
  const [data, setData] = useState<MovieData[]>([]);

  useEffect(() => {
    fetch('/api/graph03')
      .then((res) => res.json())
      .then((result) => setData(result))
      .catch((error) => console.error(error));
  }, []);

  const chartData = {
    labels: data.map((item) => item.yr),
    datasets: [
      {
        label: 'Average Opening',
        data: data.map((item) => Number(item.avg_opening)),
        borderColor: 'blue',
        tension: 0.3,
      },
      {
        label: 'Maximum Opening',
        data: data.map((item) => Number(item.max_opening)),
        borderColor: 'green',
        tension: 0.3,
      },
      {
        label: 'Minimum Opening',
        data: data.map((item) => Number(item.min_opening)),
        borderColor: 'red',
        tension: 0.3,
      },
      {
        label: 'Overall Average',
        data: data.map((item) => Number(item.overall_avg)),
        borderColor: 'orange',
        borderDash: [5, 5],
        tension: 0.3,
      },
    ],
  };

  return (
    <div style={{ width: '100%', padding: '20px' }}>
      <h2>Movie Opening Sales by Year</h2>

      {data.length > 0 ? (
        <Line
          data={chartData}
          options={{
            responsive: true,
            plugins: {
              legend: {
                position: 'top',
              },
            },
            scales: {
              y: {
                beginAtZero: true,
              },
            },
          }}
        />
      ) : (
        <p>กำลังโหลดข้อมูลกราฟ...</p>
      )}
    </div>
  );
}
