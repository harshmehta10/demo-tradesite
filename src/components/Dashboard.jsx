import React from "react";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
} from "chart.js";
import { Doughnut, Bar, Line } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement
);

export default function Dashboard() {
  // Sample Chart Data
  const doughnutData = {
    labels: ["Wins", "Losses"],
    datasets: [
      {
        data: [68, 52],
        backgroundColor: ["#10b981", "#ef4444"],
        borderWidth: 0,
      },
    ],
  };

  const barData = {
    labels: ["Avg Gain", "Avg Loss"],
    datasets: [
      {
        data: [1250, 900],
        backgroundColor: ["#10b981", "#ef4444"],
      },
    ],
  };

  const lineData = {
    labels: ["5 Jun", "6 Jun", "7 Jun", "8 Jun", "9 Jun", "10 Jun", "11 Jun"],
    datasets: [
      {
        label: "Amount in USD",
        data: [150, 200, 350, 500, 750, 600, 700],
        borderColor: "#3b82f6",
        backgroundColor: "#3b82f6",
        tension: 0.4,
      },
    ],
  };

  const mistakesData = {
    labels: ["FOMO Entry", "Blind Trade", "Revenge Trading", "No Clear Plan"],
    datasets: [
      {
        label: "Mistakes",
        data: [2, 1, 1, 6],
        backgroundColor: "#ef4444",
      },
    ],
  };

  return (
    <div className="bg-[#0f172a]  text-white ">
      <div className="container mx-auto px-4 lg:px-8 py-4 lg:py-6 space-y-5">
        {/* Grid Layout */}

        {/* Win/Loss - Doughnut */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5  ">
          <div className="bg-slate-800 px-4 py-3 rounded-xl shadow flex flex-col lg:flex-row items-center gap-10">
            <div>
              <h3 className="text-base font-semibold mb-2">Core Breakdown</h3>
              <div>
                <Doughnut data={doughnutData} />
              </div>
            </div>
            <div className="space-y-2 flex gap-4 lg:block ">
              <div className="space-y-1">
                <p className="text-sm lg:text-base ">Total Trades:</p>
                <p className="text-xs lg:text-sm">129</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm lg:text-base">Wins:</p>
                <p className="text-green-400 text-xs lg:text-sm">68 (56.7%)</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm lg:text-base">Losses:</p>
                <p className="text-red-400 text-xs lg:text-sm">52 (43.3%)</p>
              </div>
            </div>
          </div>

          {/* Win/Loss - Bar */}
          <div className="bg-slate-800 p-4 rounded-xl shadow space-y-10">
            <h3 className="text-base font-semibold">
              Quality of Wins & Losses
            </h3>
            <div className="flex justify-center h-[200px] lg:h-auto ">
              <Bar data={barData} />
            </div>
          </div>
        </div>
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 ">
          <div className="bg-slate-800 p-4 rounded-xl text-center">
            <p className="text-sm lg:text-base text-gray-400">Avg. Gain/Win</p>
            <p className="text-green-400 text-lg lg:text-xl font-bold">$1250</p>
          </div>

          <div className="bg-slate-800 p-4 rounded-xl text-center">
            <p className="text-sm lg:text-base text-gray-400">
              Avg. Loss/Trade
            </p>
            <p className="text-red-400 text-lg lg:text-xl font-bold">$900</p>
          </div>

          <div className="bg-slate-800 p-4 rounded-xl text-center">
            <p className="text-sm lg:text-base text-gray-400">Largest Win</p>
            <p className="text-green-400 text-lg lg:text-xl font-bold">$8400</p>
          </div>

          <div className="bg-slate-800 p-4 rounded-xl text-center">
            <p className="text-sm lg:text-base text-gray-400">Largest Loss</p>
            <p className="text-red-400 text-lg lg:text-xl font-bold">$3200</p>
          </div>
        </div>
        {/* Confidence Index */}
        <div className="bg-slate-800 p-4 rounded-xl shadow lg:gap-10 py-2 lg:py-3 px-4 lg:px-8 space-y-4">
          <h3 className="text-base font-semibold ">Confidence Index</h3>
          <div className="w-full h-2 bg-gray-600 rounded-full">
            <div className="w-2/4 h-2 bg-green-500 rounded-full"></div>
          </div>
          <p className="mt-2 text-xs sm:text-sm text-gray-300">
            Moderate Confidence - Improve consistency and mindset
          </p>
        </div>

        {/* Consistency - Line */}
        <div className="space-y-2  grid grid-cols-1 lg:grid-cols-2 gap-5 ">
          <div className="bg-slate-800 px-4 py-4 rounded-xl shadow space-y-2">
            <h3 className="text-base font-semibold ">Consistency Over Time</h3>
            <div className="h-[200px] lg:h-auto flex justify-center w-full">
              <Line data={lineData} />
            </div>
          </div>

          {/* Consistency Stats */}
          <div className=" grid grid-cols-2 gap-4">
            <div className="bg-slate-800 px-2 py-2 rounded-xl flex items-center justify-center">
              <p className="text-green-400 font-bold text-sm lg:text-base">
                Wins this Month: 22
              </p>
            </div>
            <div className="bg-slate-800 px-2 py-2 rounded-xl flex items-center justify-center">
              <p className="text-red-400 font-bold text-sm lg:text-base">
                Losses this Month: 15
              </p>
            </div>
            <div className="bg-slate-800 px-2 py-2 rounded-xl flex items-center justify-center">
              <p className="text-green-400 font-bold text-sm lg:text-base">
                Longest Win Streak: 7
              </p>
            </div>
            <div className="bg-slate-800 px-2 py-2 rounded-xl flex items-center justify-center">
              <p className="text-red-400 font-bold text-sm lg:text-base">
                Longest Loss Streak: 4
              </p>
            </div>
          </div>
        </div>

        {/* Profit & Loss - Line */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="bg-slate-800 p-4 rounded-xl shadow ">
            <h3 className="text-base font-semibold mb-2">Profit & Loss</h3>
            <div className="h-[200px] lg:h-auto">
              <Line data={lineData} />
            </div>
          </div>

          {/* Profit & Loss Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-slate-800 p-4 rounded-xl text-center">
              <p className="text-green-400 font-bold">Highest Profit: $1250</p>
            </div>
            <div className="bg-slate-800 p-4 rounded-xl text-center">
              <p className="text-blue-400 font-bold">Win Rate: 57.1%</p>
            </div>
            <div className="bg-slate-800 p-4 rounded-xl text-center">
              <p className="text-red-400 font-bold">Avg R/R: 1:2.07</p>
            </div>
            <div className="bg-slate-800 p-4 rounded-xl text-center">
              <p className="text-yellow-400 font-bold">Trades this Month: 7</p>
            </div>

            <div className="bg-slate-800 p-4 rounded-xl text-center">
              <p className="text-red-400 font-bold">Max Drawdown: $12,500</p>
            </div>
            <div className="bg-slate-800 p-4 rounded-xl text-center">
              <p className="text-yellow-400 font-bold">Avg Drawdown: $4200</p>
            </div>
            <div className="bg-slate-800 p-4 rounded-xl text-center">
              <p className="text-blue-400 font-bold">Current Drawdown: $3800</p>
            </div>
            <div className="bg-slate-800 p-4 rounded-xl text-center">
              <p className="text-green-400 font-bold">Avg Recovery: 6 days</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Mistakes */}
          <div className="bg-slate-800 p-4 rounded-xl shadow ">
            <h3 className="text-base font-semibold mb-2">Mistakes</h3>
            <div className="h-[200px] lg:h-auto">
              <Bar data={mistakesData} />
            </div>
          </div>

          {/* Notes */}
          <div className="bg-slate-800 p-4 rounded-xl shadow ">
            <h3 className="text-base font-semibold mb-2">Notes</h3>
            <ul className="list-disc list-inside text-xs sm:text-sm text-gray-300 space-y-2">
              <li>Don’t chase entries – wait for confirmation.</li>
              <li>
                Stick to stop-losses, small losses are better than regrets.
              </li>
              <li>Avoid impulsive trades during low-confidence moments.</li>
              <li>Review past winning setups and repeat what works.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
