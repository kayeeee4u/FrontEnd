// src/components/ScannerPage.jsx
import React, { useState } from 'react';
import ImageUploader from '../components/ImageUploader';
import NutritionCard from '../components/NutritionCard';
import HealthScore from '../components/HealthScore';
import { analyzeFoodImage } from '../utils/api'; 

import LogoLokal from '../assets/bibimbap.png';

function ScannerPage() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [nutritionData, setNutritionData] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedImage(file);
      setPreviewUrl(URL.createObjectURL(file));
      setNutritionData(null);
      setErrorMsg(null);
    }
  };

  const handleUpload = async () => {
    if (!selectedImage) return;
    setLoading(true);
    setNutritionData(null);
    setErrorMsg(null);
    
    try {
      const response = await analyzeFoodImage(selectedImage);
      setNutritionData(response.data);
    } catch (error) {
      console.error("Gagal menganalisis:", error);
      setErrorMsg(error.message || 'Terjadi kesalahan saat menganalisis gambar.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 pb-20">
      
      {/* 1. Bagian Navbar (Bilah Navigasi Atas) */}
      <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-sm border-b border-slate-100">
        <div className="flex items-center space-x-2 cursor-pointer">
          <span className="text-2xl">🥗</span>
          <span className="text-xl font-bold text-amber-500">Nutri<span className="text-emerald-500">Vision</span></span>
        </div>
        <div className="hidden md:flex space-x-6 text-sm font-semibold text-emerald-500">
          <button className="hover:text-emerald-700 transition-colors">📅 Menu</button>
          <button className="hover:text-emerald-700 transition-colors">➔ Masuk</button>
        </div>
      </nav>

      {/* 2. Bagian Hero & Judul */}
      <header className="flex flex-col items-center mt-12 mb-8 text-center px-4">
        {/* Placeholder Logo Besar */}
        <div className="flex items-center justify-center w-28 h-28 mb-4 bg-white rounded-full shadow-[0_4px_20px_-4px_rgba(16,185,129,0.2)]">
          <img src={LogoLokal} alt="bibimbap" className="object-contain w-full h-full" />
        </div>
        
        {/* Judul Website */}
        <h1 className="text-4xl md:text-5xl font-black text-amber-500 tracking-tight mb-3">
          Nutrivision
        </h1>

        <h3 className="text-3xl md:text-4xl font-black text-amber-300 tracking-tight mb-3">
          Nutrition Scanner
        </h3>
        
        {/* Keterangan Website */}
        <p className="text-slate-500 font-medium text-lg max-w-md">
          Cari tahu kandungan gizi dari makanan hanya dengan upload foto.
        </p>
      </header>

      {/* 3. Area Upload */}
      <main className="max-w-xl mx-auto space-y-6 px-4">
        {/* bingkai area upload*/}
        <div className="bg-white p-4 md:p-6 rounded-3xl shadow-sm border border-slate-100">
          <ImageUploader 
            previewUrl={previewUrl} 
            onImageChange={handleImageChange} 
          />
          
          <button 
            onClick={handleUpload}
            disabled={!selectedImage || loading}
            className="w-full mt-4 py-4 text-lg font-bold text-white transition-all rounded-2xl bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-300 active:scale-[0.98]"
          >
            {loading ? 'AI Sedang Menganalisis...' : '🔍 Deteksi Gizi Makanan'}
          </button>
        </div>

        {/* Pesan Error */}
        {errorMsg && (
          <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-xl flex items-start gap-2">
            <span className="text-red-500 text-lg">⚠️</span>
            <p className="text-sm text-red-600 font-medium">{errorMsg}</p>
          </div>
        )}

        {/* Hasil Analisis */}
        {nutritionData && (
          <div className="animate-fade-in-up mt-8">
            <NutritionCard data={nutritionData} />
            <HealthScore score={nutritionData.healthScore} />
          </div>
        )}
      </main>
      
    </div>
  );
}

export default ScannerPage;