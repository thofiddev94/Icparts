"use client";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface Props {
  type?: 'bar' | 'line';
  data: number[];
  labels: string[];
  title?: string;
}

const YearlyPerformanceChart: React.FC<Props> = ({ type = 'bar', data, labels, title }) => {
  const chartData = {
    labels,
    datasets: [
      {
        label: title || 'Performance',
        data,
        backgroundColor: 'rgba(99, 102, 241, 0.6)',
        borderColor: 'rgba(99, 102, 241, 1)',
        borderWidth: 2,
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context: any) => `${context.dataset.label}: ${context.parsed.y}`,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return type === 'line' ? <Line data={chartData} options={options} /> : <Bar data={chartData} options={options} />;
};

export default YearlyPerformanceChart;
