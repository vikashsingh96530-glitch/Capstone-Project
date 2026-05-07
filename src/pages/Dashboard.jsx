import React, { useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { addMeal } from '../store/healthSlice';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

export default function Dashboard() {
  const meals = useSelector((state) => state.health.meals);
  const profile = useSelector((state) => state.health.profile);
  const dispatch = useDispatch();

  // Performance Optimization: Memoize chart data so it only recalculates when 'meals' changes
  const chartData = useMemo(() => {
    const labels = meals.map(meal => meal.date || 'Today');
    const calories = meals.map(meal => meal.calories || 0);

    return {
      labels,
      datasets: [
        {
          label: 'Calories Consumed',
          data: calories,
          borderColor: '#3b82f6', // blue-500
          backgroundColor: 'rgba(59, 130, 246, 0.15)',
          fill: true,
          tension: 0.4, // Makes the line curved
          pointBackgroundColor: '#10b981', // emerald-500
          pointBorderWidth: 2,
          pointRadius: 4,
        },
      ],
    };
  }, [meals]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
      title: { display: false },
    },
    scales: {
      y: { beginAtZero: true, grid: { color: '#f1f5f9' } },
      x: { grid: { display: false } }
    },
  };

  return (
    <div className="py-4 md:py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800 tracking-tight">Dashboard Overview</h1>
        <button 
          onClick={() => dispatch(addMeal({ id: Date.now(), date: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}), calories: Math.floor(Math.random() * 500) + 200 }))}
          className="bg-gradient-to-r from-emerald-400 to-emerald-600 text-white px-5 py-2.5 rounded-full shadow-lg hover:shadow-emerald-500/30 hover:scale-105 transition-all font-semibold flex items-center gap-2"
        >
          <span className="text-xl leading-none">+</span> Add Meal Entry
        </button>
      </div>
      
      {!profile ? (
        <div className="mb-8 p-6 bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl shadow-sm border border-amber-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h3 className="text-lg font-bold text-amber-800">Complete Your Profile</h3>
            <p className="text-amber-700/80 text-sm mt-1">Set your goals and body metrics to get personalized insights.</p>
          </div>
          <Link to="/onboarding" className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-2.5 rounded-full font-medium transition-colors shadow-sm whitespace-nowrap">Setup Profile</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col hover:shadow-md transition-shadow">
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Current Goal</span>
            <span className="text-2xl font-bold text-slate-800">{profile.goal.replace('_', ' ').toUpperCase()} 🎯</span>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col hover:shadow-md transition-shadow">
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Body Weight</span>
            <span className="text-2xl font-bold text-slate-800">{profile.weight} <span className="text-lg text-slate-400">kg</span> ⚖️</span>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col hover:shadow-md transition-shadow">
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Total Meals Tracked</span>
            <span className="text-2xl font-bold text-slate-800">{meals.length} <span className="text-lg text-slate-400">entries</span> 🥗</span>
          </div>
        </div>
      )}

      <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 max-w-5xl h-[400px]">
        <h2 className="text-lg font-bold text-slate-700 mb-4">Weekly Calorie Progress</h2>
        {meals.length > 0 ? (
          <Line options={options} data={chartData} />
        ) : (
          <div className="h-full flex items-center justify-center">
            <p className="text-slate-400 font-medium bg-slate-50 px-6 py-3 rounded-full">No meal data available. Add meals to see your chart.</p>
          </div>
        )}
      </div>
    </div>
  );
}
