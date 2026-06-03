import React from 'react';
// 1. Mengimpor komponen ScannerPage dari folder pages
import ScannerPage from './pages/ScannerPage';

function App() {
  return (
    // 2. Memanggil/me-render komponen tersebut di dalam aplikasi
    <div className="w-full min-h-screen bg-slate-50">
      <ScannerPage />
    </div>
  );
}

export default App;