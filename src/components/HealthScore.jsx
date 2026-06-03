// src/components/HealthScore.jsx
import React from 'react';

function HealthScore({ score }) {
  if (!score) return null;

  // Menentukan warna berdasarkan skor
  const getScoreColor = () => {
    if (score >= 80) return 'text-emerald-700 bg-emerald-100 border-emerald-200';
    if (score >= 60) return 'text-amber-700 bg-amber-100 border-amber-200';
    return 'text-red-700 bg-red-100 border-red-200';
  };

  return (
    <div className={`w-full p-4 mt-4 border rounded-xl flex flex-col items-center justify-center ${getScoreColor()}`}>
      <span className="text-sm font-semibold uppercase tracking-wider mb-1">Skor Kualitas Gizi</span>
      <span className="text-4xl font-black">{score}</span>
    </div>
  );
}

export default HealthScore;