import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { setProfile } from '../store/healthSlice';
import { useNavigate } from 'react-router-dom';

export default function OnboardingForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ age: '', weight: '', height: '', goal: '' });
  const [errors, setErrors] = useState({});
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleNext = () => {
    // Basic Validation
    if (step === 1 && (!formData.age || !formData.weight || !formData.height)) {
      setErrors({ message: 'All fields are required in step 1' });
      return;
    }
    setErrors({});
    setStep(2);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.goal) {
      setErrors({ message: 'Please select a goal' });
      return;
    }
    // Save to Redux and redirect
    dispatch(setProfile(formData));
    navigate('/dashboard');
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-8 bg-white/80 backdrop-blur-md rounded-[2rem] shadow-xl border border-white/50">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-extrabold text-slate-800">Let's Get Started!</h2>
        <p className="text-slate-500 mt-2">Tell us about yourself to personalize your experience.</p>
      </div>

      {/* Step Indicator */}
      <div className="flex justify-center mb-8 space-x-2">
        <div className={`h-2 w-12 rounded-full ${step === 1 ? 'bg-blue-600' : 'bg-blue-200'}`}></div>
        <div className={`h-2 w-12 rounded-full ${step === 2 ? 'bg-blue-600' : 'bg-slate-200'}`}></div>
      </div>

      {errors.message && <p className="text-red-500 mb-4 bg-red-50 p-3 rounded-lg text-sm text-center border border-red-100">{errors.message}</p>}
      
      <form onSubmit={handleSubmit}>
        {step === 1 && (
          <div className="space-y-5 animate-fade-in-up">
            <h3 className="text-lg font-bold text-slate-700 border-b pb-2">Step 1: Physical Details</h3>
            <input type="number" placeholder="Age (e.g., 25)" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none" 
              value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} />
            <input type="number" placeholder="Weight (kg)" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
              value={formData.weight} onChange={e => setFormData({...formData, weight: e.target.value})} />
            <input type="number" placeholder="Height (cm)" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
              value={formData.height} onChange={e => setFormData({...formData, height: e.target.value})} />
            <button type="button" onClick={handleNext} className="w-full bg-slate-800 text-white font-bold py-3 rounded-xl mt-4 shadow-md hover:bg-slate-700 transition-colors">Continue ➔</button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5 animate-fade-in-up">
            <h3 className="text-lg font-bold text-slate-700 border-b pb-2">Step 2: Your Goals</h3>
            <select className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none text-slate-700" value={formData.goal} 
              onChange={e => setFormData({...formData, goal: e.target.value})}>
              <option value="" disabled>Select a Goal</option>
              <option value="lose_weight">🔥 Lose Weight</option>
              <option value="maintain">⚖️ Maintain Weight</option>
              <option value="build_muscle">💪 Build Muscle</option>
            </select>
            <div className="flex space-x-4 mt-6">
              <button type="button" onClick={() => setStep(1)} className="w-1/3 bg-white border border-slate-300 text-slate-700 font-bold py-3 rounded-xl hover:bg-slate-50 transition-colors">Back</button>
              <button type="submit" className="w-2/3 bg-gradient-to-r from-blue-600 to-emerald-500 text-white font-bold py-3 rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all">Complete Setup</button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
