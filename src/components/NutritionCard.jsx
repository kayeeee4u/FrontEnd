// src/components/NutritionCard.jsx
import React from 'react';

function NutritionCard({ data }) {
  if (!data) return null;

  // foodName bisa string (dari Flask) atau object {indonesian, english} (dari DB)
  const resolveFoodName = (name) => {
    if (!name) return null;
    if (typeof name === 'object') return name.indonesian || name.english || null;
    return name;
  };

  const displayName = resolveFoodName(data.foodName);

  const rows = [
    { icon: '🌾', label: 'Karbohidrat', value: `${data.carbs}g`,   color: 'amber'  },
    { icon: '🥩', label: 'Protein',      value: `${data.protein}g`, color: 'red'    },
    { icon: '🥦', label: 'Sayur & Buah', value: `${data.veggies}g`, color: 'green'  },
    { icon: '🔥', label: 'Kalori',       value: data.calories ? `${data.calories} kkal` : '—', color: 'orange' },
    { icon: '💧', label: 'Lemak',        value: data.fat  ? `${data.fat}g`  : '—', color: 'blue'   },
    { icon: '🌿', label: 'Serat',        value: data.fiber ? `${data.fiber}g` : '—', color: 'teal'  },
  ];

  const colorMap = {
    amber : { bg: 'bg-amber-50',  text: 'text-amber-700',  bold: 'text-amber-600'  },
    red   : { bg: 'bg-red-50',    text: 'text-red-700',    bold: 'text-red-600'    },
    green : { bg: 'bg-green-50',  text: 'text-green-700',  bold: 'text-green-600'  },
    orange: { bg: 'bg-orange-50', text: 'text-orange-700', bold: 'text-orange-600' },
    blue  : { bg: 'bg-blue-50',   text: 'text-blue-700',   bold: 'text-blue-600'   },
    teal  : { bg: 'bg-teal-50',   text: 'text-teal-700',   bold: 'text-teal-600'   },
  };

  return (
    <div className="w-full p-5 bg-white border shadow-sm border-slate-100 rounded-2xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-slate-800">Komposisi Gizi</h2>
        {displayName && (
          <div className="flex flex-col items-end">
            <span className="text-sm font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
              {displayName}
            </span>
            {data.confidence && (
              <span className="text-xs text-slate-400 mt-1">
                Keyakinan: {data.confidence}%
              </span>
            )}
          </div>
        )}
      </div>

      {/* Nutrition grid */}
      <div className="grid grid-cols-2 gap-2">
        {rows.map(({ icon, label, value, color }) => {
          const c = colorMap[color];
          return (
            <div key={label} className={`flex items-center gap-2 p-3 ${c.bg} rounded-xl`}>
              <span className="text-xl">{icon}</span>
              <div>
                <p className={`text-xs font-medium ${c.text}`}>{label}</p>
                <p className={`text-sm font-bold ${c.bold}`}>{value}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Alternatives */}
      {data.alternatives && data.alternatives.length > 0 && (
        <div className="mt-4 pt-3 border-t border-slate-100">
          <p className="text-xs font-semibold text-slate-500 mb-2">Kemungkinan lain:</p>
          <div className="flex flex-wrap gap-2">
            {data.alternatives.map((alt, i) => (
              <span key={i} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-full">
                {alt.foodName} ({alt.confidence}%)
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Method badge */}
      {!data.confidence && (
        <p className="mt-3 text-xs text-center text-slate-400">
          ⚠️ Analisis warna — jalankan Flask server untuk hasil ML
        </p>
      )}
    </div>
  );
}

export default NutritionCard;