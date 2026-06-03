// src/components/ImageUploader.jsx
import React from 'react';

function ImageUploader({ previewUrl, onImageChange }) {
  return (
    <div className="relative flex flex-col items-center justify-center w-full h-72 overflow-hidden bg-white border-2 border-dashed rounded-2xl border-emerald-300 hover:bg-emerald-50 transition-colors">
      {previewUrl ? (
        <img 
          src={previewUrl} 
          alt="Pratinjau Piring" 
          className="object-cover w-full h-full"
        />
      ) : (
        <div className="flex flex-col items-center text-slate-400">
          <svg className="w-12 h-12 mb-3 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path>
          </svg>
          <span className="text-sm font-medium">Tekan untuk ambil foto makanan</span>
        </div>
      )}
      <input 
        type="file" 
        accept="image/*" 
        onChange={onImageChange}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
      />
    </div>
  );
}

export default ImageUploader;