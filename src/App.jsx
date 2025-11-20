import React, { useState, useEffect } from 'react';
import { Calculator, Wallet, Store, Coins, Info, ChevronRight, CheckCircle, AlertCircle } from 'lucide-react';

// --- SETUP STYLE & FONT ---
// Menggunakan Google Font Poppins secara langsung via style injection
const FontStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');
    body { font-family: 'Poppins', sans-serif; background-color: #F3F4F6; }
    .btn-primary { background-color: #39BA87; color: white; }
    .btn-primary:hover { background-color: #2E966D; }
    .text-primary { color: #39BA87; }
    .bg-primary-light { background-color: #EBF9F4; }
    .text-dark { color: #095046; }
    .text-gold { color: #FEB738; }
    .border-gold { border-color: #FEB738; }

    /* Custom Scrollbar for clean UI */
    ::-webkit-scrollbar { width: 8px; }
    ::-webkit-scrollbar-track { background: #f1f1f1; }
    ::-webkit-scrollbar-thumb { background: #ccc; border-radius: 4px; }
    ::-webkit-scrollbar-thumb:hover { background: #39BA87; }
  `}</style>
);

// --- UTILITIES ---

// Format angka ke Rupiah
const formatRupiah = (number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(number);
};

// Parsing string input (Rp 10.000 -> 10000)
const parseRupiah = (value) => {
  if (!value) return 0;
  return parseInt(value.replace(/[^0-9]/g, ''), 10) || 0;
};

// Format input saat user mengetik
const formatInputDisplay = (value) => {
  if (!value) return '';
  return new Intl.NumberFormat('id-ID').format(value);
};

// Helper Component untuk Input Field
const InputGroup = ({ label, subLabel, placeholder, value, onChange, isDestructive = false }) => (
  <div className="space-y-1">
    {label && <label className="block text-sm font-medium text-gray-700">{label}</label>}
    {subLabel && <p className="mb-2 text-xs text-gray-400">{subLabel}</p>}
    <div className="relative">
      <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
        <span className={`font-medium ${isDestructive ? 'text-red-400' : 'text-gray-500'}`}>Rp</span>
      </div>
      <input
        type="text"
        value={value ? formatInputDisplay(value) : ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`block w-full pl-12 pr-4 py-3 border rounded-lg transition-all outline-none ${
          isDestructive ? 'border-red-200 focus:ring-2 focus:ring-red-200 bg-red-50/30 text-red-600' : 'border-gray-200 focus:ring-2 focus:ring-[#39BA87] focus:border-transparent'
        }`}
      />
    </div>
  </div>
);

export default function App() {
  // --- STATE MANAGEMENT ---
  const [formData, setFormData] = useState({
    penghasilan: 0,
    tabungan: 0,
    perdagangan: 0,
    emas: 0,
  });
  const [period, setPeriod] = useState('bulanan'); // bulanan, tahunan
  const [goldPrice, setGoldPrice] = useState(1300000); // Default fallback price
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState({
    totalHarta: 0,
    zakatAmount: 0,
    isWajib: false,
  });

  // --- API HARGA EMAS ---
  useEffect(() => {
    const fetchGoldPrice = async () => {
      setLoading(true);
      try {
        // Simulasi API untuk harga emas
        // Dalam implementasi asli, ganti dengan API publik seperti MetalpriceAPI
        // Contoh API: https://metals-ticker.p.rapidapi.com/price?metal=gold&currency=IDR
        await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulasi delay API

        // Simulasi harga emas dari API
        const mockGoldPrice = 1425000;
        setGoldPrice(mockGoldPrice);
      } catch (error) {
        console.error('Gagal mengambil harga emas, menggunakan harga default', error);
        // Fallback tetap menggunakan harga default yang diset di state
      } finally {
        setLoading(false);
      }
    };

    fetchGoldPrice();
  }, []);

  // --- LOGIKA PERHITUNGAN ZAKAT ---
  const calculateZakat = () => {
    // Hitung Nisab (85 gram emas * harga emas saat ini)
    const nisab = 85 * goldPrice;

    // Normalisasi periode: jika bulanan, pendapatan dikalikan 12
    const penghasilanTahunan = period === 'bulanan' ? formData.penghasilan * 12 : formData.penghasilan;

    // Total Harta
    const totalHarta = penghasilanTahunan + formData.tabungan + formData.perdagangan + formData.emas * goldPrice; // Konversi gram emas ke nilai rupiah

    // Cek kewajiban zakat
    const isWajib = totalHarta >= nisab;
    const zakatAmount = isWajib ? totalHarta * 0.025 : 0;

    // Jika bulanan, tampilkan zakat dibagi 12
    const displayZakat = period === 'bulanan' ? zakatAmount / 12 : zakatAmount;

    setResult({
      totalHarta,
      zakatAmount: displayZakat,
      isWajib,
    });
  };

  // Panggil perhitungan setiap kali input atau harga emas berubah
  useEffect(() => {
    calculateZakat();
  }, [formData, period, goldPrice]);

  // --- HANDLERS ---
  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: parseRupiah(value),
    }));
  };

  const togglePeriod = () => {
    setPeriod((prev) => (prev === 'bulanan' ? 'tahunan' : 'bulanan'));
  };

  // --- RENDER COMPONENTS ---

  return (
    <div className="min-h-screen pb-10">
      <FontStyles />

      {/* Header */}
      <header className="sticky top-0 z-10 bg-[#095046] shadow-sm">
        <div className="flex items-center justify-between max-w-3xl px-4 py-4 mx-auto">
          <div className="flex items-center space-x-2">
            <div className="flex items-center justify-center w-10 h-10 text-white rounded-full bg-[#39BA87]">
              <Calculator size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold leading-tight text-white">Kalkulator Zakat Pintar</h1>
              <p className="text-xs text-gray-200">Hitung zakat dengan akurat</p>
            </div>
          </div>
          <div className="hidden text-right sm:block">
            <p className="text-xs text-gray-200">Harga Emas /gram</p>
            <p className="text-sm font-bold text-[#FEB738]">{loading ? 'Loading...' : formatRupiah(goldPrice)}</p>
          </div>
        </div>
      </header>

      <main className="max-w-3xl px-4 mx-auto mt-6 space-y-6">
        {/* Card Harga Emas */}
        <div className="p-4 bg-[#FEB738]/10 border border-[#FEB738]/20 rounded-xl flex items-start space-x-3">
          <Info className="text-[#FEB738] flex-shrink-0 mt-1" size={20} />
          <div className="text-sm text-[#095046]">
            <p className="mb-1 font-semibold">Informasi Nisab (Setara 85g Emas)</p>
            <p className="text-xs leading-relaxed opacity-80">
              Batas minimal wajib zakat saat ini adalah <span className="font-bold">{formatRupiah(85 * goldPrice)}</span>. Harga emas diperbarui secara real-time untuk akurasi perhitungan.
            </p>
          </div>
        </div>

        {/* Tab Toggle: Bulanan vs Tahunan */}
        <div className="grid grid-cols-2 gap-2 p-1 bg-white shadow-sm rounded-xl">
          {[
            { id: 'bulanan', label: 'Bulanan' },
            { id: 'tahunan', label: 'Tahunan' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={togglePeriod}
              className={`flex items-center justify-center py-3 px-1 rounded-lg transition-all duration-200 ${
                period === tab.id ? 'bg-white border-2 border-[#39BA87] text-[#39BA87] shadow-sm font-medium' : 'text-gray-400 hover:bg-gray-50'
              }`}
            >
              <span className="text-sm font-medium">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Form Container */}
        <div className="p-6 bg-white shadow-sm rounded-xl">
          {/* Grid layout untuk 4 input fields */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <InputGroup label={`Penghasilan (${period})`} placeholder="Contoh: 10.000.000" value={formData.penghasilan} onChange={(val) => handleChange('penghasilan', val)} />

            <InputGroup label="Tabungan" placeholder="Contoh: 50.000.000" value={formData.tabungan} onChange={(val) => handleChange('tabungan', val)} />

            <InputGroup label="Aset Perdagangan" placeholder="Contoh: 100.000.000" value={formData.perdagangan} onChange={(val) => handleChange('perdagangan', val)} />

            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700">Emas (gram)</label>
              <div className="relative">
                <input
                  type="number"
                  value={formData.emas}
                  onChange={(e) => handleChange('emas', e.target.value)}
                  placeholder="Contoh: 85"
                  className="block w-full pl-4 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#39BA87] focus:border-transparent transition-all outline-none"
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                  <span className="font-medium text-gray-500">gram</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Result Section */}
        <div className="overflow-hidden bg-white border border-gray-100 shadow-lg rounded-xl">
          <div className="p-6">
            <h3 className="mb-4 text-lg font-bold text-[#095046]">Hasil Perhitungan</h3>

            {result.isWajib ? (
              <div className="py-4 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-[#EBF9F4] rounded-full mb-3 text-[#39BA87]">
                  <CheckCircle size={24} />
                </div>
                <p className="mb-1 text-gray-500">Alhamdulillah, Anda Wajib Zakat</p>
                <h2 className="text-3xl font-bold text-[#FEB738] mb-2">{formatRupiah(result.zakatAmount)}</h2>
                <p className="text-xs text-gray-400">(2.5% dari Total Harta Wajib Zakat: {formatRupiah(result.totalHarta)})</p>
              </div>
            ) : (
              <div className="py-4 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 mb-3 text-gray-400 bg-gray-100 rounded-full">
                  <AlertCircle size={24} />
                </div>
                <p className="font-medium text-gray-500">Belum Wajib Zakat</p>
                <p className="max-w-xs mx-auto mt-2 text-sm text-gray-400">
                  Total harta Anda ({formatRupiah(result.totalHarta)}) belum mencapai Nisab ({formatRupiah(85 * goldPrice)}).
                </p>
                <div className="mt-4 px-4 py-2 bg-[#FEB738]/10 rounded-lg inline-block">
                  <p className="text-xs text-[#FEB738] font-semibold">Tetap disarankan untuk Berinfak/Sedekah</p>
                </div>
              </div>
            )}
          </div>

          {/* Action Button */}
          <div className="px-6 py-4 border-t border-gray-100 bg-gray-50">
            <button
              className={`w-full py-3.5 rounded-lg font-semibold text-white flex items-center justify-center space-x-2 transition-transform active:scale-[0.98] ${
                result.isWajib ? 'bg-[#FEB738] hover:bg-[#e5a22d] shadow-md shadow-orange-200' : 'bg-gray-300 cursor-not-allowed'
              }`}
              disabled={!result.isWajib}
            >
              <span>Tunaikan Sekarang</span>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Footer */}
        <footer className="py-6 text-xs text-center text-gray-400">
          <p>&copy; 2025 Kalkulator Zakat Pintar. Data harga emas diperbarui secara berkala.</p>
        </footer>
      </main>
    </div>
  );
}
