import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bookmark, Search, Clock, Repeat, Layers, X } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const WORKOUT_CATEGORIES = [
  'ALL',
  'Chest',
  'Back',
  'Shoulders',
  'Biceps',
  'Triceps',
  'Legs',
  'Abs',
  'Full Body',
  'Cardio',
  'Strength Training',
];

export default function WorkoutLibraryPage() {
  const { isAuthenticated, isWorkoutSaved, toggleSavedWorkout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [workouts, setWorkouts] = useState([]);
  const [category, setCategory] = useState('ALL');
  const [difficulty, setDifficulty] = useState('ALL');
  const [search, setSearch] = useState('');
  const [activeWorkout, setActiveWorkout] = useState(null);

  const loadWorkouts = useCallback(async () => {
    const params = new URLSearchParams();
    if (category !== 'ALL') params.set('category', category);
    if (difficulty !== 'ALL') params.set('difficulty', difficulty);
    if (search.trim()) params.set('search', search.trim());

    const { data } = await api.get(`/workouts?${params.toString()}`);
    setWorkouts(data.workouts || []);
  }, [category, difficulty, search]);

  useEffect(() => {
    const t = setTimeout(loadWorkouts, 150);
    return () => clearTimeout(t);
  }, [loadWorkouts]);

  const handleSave = async (workoutId) => {
    if (!isAuthenticated) {
      showToast('Sign in to save favourite workouts to your dashboard.', 'info');
      navigate('/login');
      return;
    }
    await toggleSavedWorkout(workoutId);
    showToast(isWorkoutSaved(workoutId) ? 'Removed from saved workouts.' : 'Workout saved!');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-zinc-800 pb-8">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF6B00]">
          Exercise Technique &amp; Programming
        </p>
        <h1 className="section-title mt-1">WORKOUT &amp; EXERCISE LIBRARY</h1>
        <p className="mt-2 max-w-2xl text-sm text-zinc-400">
          Master compound and isolation exercises across 10 muscle and training categories with
          sets, reps, rest intervals, and step-by-step form cues.
        </p>

        {/* Category Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {WORKOUT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition ${
                category === cat
                  ? 'bg-[#FF6B00] text-black'
                  : 'border border-zinc-800 bg-[#181818] text-zinc-300 hover:border-[#FF6B00]'
              }`}
            >
              {cat === 'ALL' ? 'All Categories' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Search & Difficulty */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-zinc-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search exercises (e.g., Squat, Curl, Deadlift)..."
            className="input-dark pl-10"
          />
        </div>
        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          className="input-dark sm:w-48"
        >
          <option value="ALL">All Difficulties</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>
      </div>

      {/* Grid */}
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {workouts.map((w) => {
          const saved = isWorkoutSaved(w._id);
          return (
            <div key={w._id} className="card-surface flex flex-col overflow-hidden hover:border-[#FF6B00]/60">
              <div className="relative aspect-video overflow-hidden bg-zinc-900">
                <img src={w.mediaUrl} alt={w.name} className="h-full w-full object-cover" />
                <span className="absolute left-3 top-3 rounded bg-[#FF6B00] px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-black">
                  {w.category}
                </span>
                <button
                  onClick={() => handleSave(w._id)}
                  className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur ${
                    saved
                      ? 'border-[#FF6B00] bg-[#FF6B00] text-black'
                      : 'border-zinc-700 bg-black/60 text-white hover:border-[#FF6B00]'
                  }`}
                  title="Save Workout"
                >
                  <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
                </button>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#FF6B00]">{w.difficulty}</span>
                  <span className="text-zinc-400">{w.equipmentNeeded}</span>
                </div>
                <h3 className="mt-1.5 font-display text-2xl font-bold uppercase text-white">
                  {w.name}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                  {w.description}
                </p>

                <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-zinc-800 bg-[#0d0d0d] p-2.5 text-center text-[11px]">
                  <div>
                    <Layers className="mx-auto h-3.5 w-3.5 text-[#FF6B00]" />
                    <p className="mt-1 font-bold text-white">{w.sets}</p>
                  </div>
                  <div>
                    <Repeat className="mx-auto h-3.5 w-3.5 text-[#FF6B00]" />
                    <p className="mt-1 font-bold text-white">{w.reps}</p>
                  </div>
                  <div>
                    <Clock className="mx-auto h-3.5 w-3.5 text-[#FF6B00]" />
                    <p className="mt-1 font-bold text-white">{w.restPeriod}</p>
                  </div>
                </div>

                <button
                  onClick={() => setActiveWorkout(w)}
                  className="btn-secondary mt-5 w-full py-2.5 text-xs uppercase"
                >
                  View Step-by-Step Guide
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Exercise Detail Modal */}
      {activeWorkout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="card-surface max-h-[90vh] w-full max-w-2xl overflow-y-auto p-6">
            <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
              <div>
                <span className="text-xs font-bold uppercase text-[#FF6B00]">
                  {activeWorkout.category} • {activeWorkout.difficulty}
                </span>
                <h2 className="font-display text-3xl font-extrabold uppercase text-white">
                  {activeWorkout.name}
                </h2>
              </div>
              <button
                onClick={() => setActiveWorkout(null)}
                className="rounded-lg p-1 text-zinc-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <img
              src={activeWorkout.mediaUrl}
              alt={activeWorkout.name}
              className="mt-4 aspect-video w-full rounded-xl object-cover"
            />

            <p className="mt-4 text-sm text-zinc-300">{activeWorkout.description}</p>

            <div className="mt-4 grid grid-cols-3 gap-3 rounded-xl border border-zinc-800 bg-[#0d0d0d] p-3 text-center text-xs">
              <div>
                <span className="text-zinc-500">Sets</span>
                <p className="font-bold text-white">{activeWorkout.sets}</p>
              </div>
              <div>
                <span className="text-zinc-500">Repetitions</span>
                <p className="font-bold text-white">{activeWorkout.reps}</p>
              </div>
              <div>
                <span className="text-zinc-500">Rest Period</span>
                <p className="font-bold text-white">{activeWorkout.restPeriod}</p>
              </div>
            </div>

            <div className="mt-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
                Execution Instructions
              </h3>
              <ol className="mt-3 space-y-2.5 text-sm text-zinc-200">
                {activeWorkout.instructions.map((step, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF6B00]/20 text-xs font-bold text-[#FF6B00]">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => handleSave(activeWorkout._id)}
                className="btn-primary flex-1 py-2.5 text-xs uppercase"
              >
                <Bookmark className="h-4 w-4" />
                {isWorkoutSaved(activeWorkout._id) ? 'Saved in Dashboard' : 'Save Favourite Workout'}
              </button>
              <button onClick={() => setActiveWorkout(null)} className="btn-secondary px-5 py-2.5 text-xs">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
