import React, { useState } from 'react';
import { 
  Star, 
  Clock, 
  Search, 
  Filter, 
  Download, 
  LayoutGrid, 
  List, 
  UserCheck, 
  GraduationCap, 
  Heart, 
  Users2 
} from 'lucide-react';
import { 
  FIRMA_DAGILIMI, 
  OGRENIM_DURUMU, 
  CINSIYET_DAGILIMI, 
  MEDENI_DURUM, 
  PERSONNEL_LIST 
} from '../../data/mockData';
import { DonutChart } from '../DonutChart';
import { PersonnelRecord } from '../../types';
import { useDataRandomizer } from '../../context/RandomizerContext';

export const PersonelDashboard: React.FC = () => {
  const { randomVersion } = useDataRandomizer();
  void randomVersion;
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFirmaFilter, setSelectedFirmaFilter] = useState<string>('all');
  const [selectedGenderFilter, setSelectedGenderFilter] = useState<string>('all');

  // Filtered personnel data
  const filteredPersonnel = PERSONNEL_LIST.filter((p) => {
    const matchesSearch =
      p.adSoyad.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.birim.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.unvan.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.sehir.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFirma =
      selectedFirmaFilter === 'all' || p.firma === selectedFirmaFilter;
    const matchesGender =
      selectedGenderFilter === 'all' || p.cinsiyet === selectedGenderFilter;

    return matchesSearch && matchesFirma && matchesGender;
  });

  const exportToCSV = () => {
    const headers = ['ID', 'Ad Soyad', 'Firma', 'Öğrenim', 'Cinsiyet', 'Medeni Durum', 'Unvan', 'Birim', 'Şehir'];
    const rows = filteredPersonnel.map((p) => [
      p.id,
      p.adSoyad,
      p.firma,
      p.ogrenim,
      p.cinsiyet,
      p.medeniDurum,
      p.unvan,
      p.birim,
      p.sehir,
    ]);
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'yesilay_personel_listesi.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex-1 p-3.5 sm:p-6 overflow-y-auto">
      {/* Top Title Bar matching Screenshot 2 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-5 sm:mb-6">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
            Personel Listesi
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            İnsan Kıymetleri · Sayısal Genel Bakış
          </p>
        </div>

        {/* Action toolbar */}
        <div className="flex flex-wrap items-center gap-2">
          {/* View switcher */}
          <div className="bg-slate-100 p-1 rounded-xl flex items-center gap-1 border border-slate-200">
            <button
              onClick={() => setViewMode('cards')}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                viewMode === 'cards'
                  ? 'bg-white text-emerald-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Grafik Görünümü</span>
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                viewMode === 'table'
                  ? 'bg-white text-emerald-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>Liste & Tablo</span>
            </button>
          </div>

          <button
            onClick={exportToCSV}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-xl text-xs font-bold border border-emerald-200 transition-colors whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Excel Dışa Aktar</span>
          </button>
        </div>
      </div>

      {viewMode === 'cards' ? (
        /* 4 Donut chart cards matching Screenshot 2 exactly */
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Card 1: Firma Dağılımı */}
          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xs flex flex-col justify-between">
            <div>
              {/* Header */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                  <Star className="w-4 h-4 fill-white text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-800">Firma Dağılımı</h3>
                  <p className="text-[11px] text-slate-400">Firmalara göre personel dağılımı</p>
                </div>
              </div>

              {/* Subheader banner */}
              <div className="mt-4 p-3 bg-slate-50/80 rounded-xl flex items-center justify-between border border-slate-100">
                <div>
                  <span className="text-[10px] font-bold tracking-wider text-slate-400 uppercase block">
                    EN YÜKSEK KATEGORİ
                  </span>
                  <span className="text-xs font-extrabold text-slate-800 block mt-0.5">
                    TÜRKİYE YEŞİLAY VAKFI
                  </span>
                  <span className="text-[10px] text-slate-500 font-medium">848 kişi</span>
                </div>
                <div className="text-right">
                  <div className="text-[10px] font-bold text-slate-400 tracking-wider">KİŞİ &nbsp; TARİH</div>
                  <div className="text-xs font-extrabold text-slate-800 mt-0.5">
                    848 &nbsp; <span className="font-semibold text-slate-600">20.07.2026</span>
                  </div>
                </div>
              </div>

              {/* Donut Chart */}
              <div className="mt-4 py-2">
                <DonutChart data={FIRMA_DAGILIMI} size={230} strokeWidth={44} />
              </div>
            </div>

            {/* Footer */}
            <div className="mt-4 pt-3 border-t border-slate-50 flex items-center gap-1.5 text-[11px] text-slate-400">
              <Clock className="w-3.5 h-3.5" />
              <span>Son güncelleme: 20.07.2026</span>
            </div>
          </div>

          {/* Card 2: Öğrenim Durumu */}
          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xs flex flex-col justify-between">
            <div>
              {/* Header */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-purple-600 text-white flex items-center justify-center shrink-0">
                  <Star className="w-4 h-4 fill-white text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-800">Öğrenim Durumu</h3>
                  <p className="text-[11px] text-slate-400">Öğrenim durumuna göre personel dağılımı</p>
                </div>
              </div>

              {/* Subheader banner */}
              <div className="mt-4 p-3 bg-purple-50/50 rounded-xl flex items-center justify-between border border-purple-100/60">
                <div>
                  <span className="text-[10px] font-bold tracking-wider text-purple-400 uppercase block">
                    EN YÜKSEK KATEGORİ
                  </span>
                  <span className="text-xs font-extrabold text-slate-800 block mt-0.5">
                    Tanımsız
                  </span>
                  <span className="text-[10px] text-slate-500 font-medium">704 kişi</span>
                </div>
                <div className="text-right">
                  <div className="text-[10px] font-bold text-purple-400 tracking-wider">KİŞİ &nbsp; TARİH</div>
                  <div className="text-xs font-extrabold text-purple-800 mt-0.5">
                    704 &nbsp; <span className="font-semibold text-purple-600">20.07.2026</span>
                  </div>
                </div>
              </div>

              {/* Donut Chart */}
              <div className="mt-4 py-2">
                <DonutChart data={OGRENIM_DURUMU} size={230} strokeWidth={44} />
              </div>
            </div>

            {/* Footer */}
            <div className="mt-4 pt-3 border-t border-slate-50 flex items-center gap-1.5 text-[11px] text-slate-400">
              <Clock className="w-3.5 h-3.5" />
              <span>Son güncelleme: 20.07.2026</span>
            </div>
          </div>

          {/* Card 3: Cinsiyet Dağılımı */}
          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xs flex flex-col justify-between">
            <div>
              {/* Header */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-pink-500 text-white flex items-center justify-center shrink-0">
                  <Star className="w-4 h-4 fill-white text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-800">Cinsiyet Dağılımı</h3>
                  <p className="text-[11px] text-slate-400">Güncel personel sayılarına göre cinsiyet dağılımı</p>
                </div>
              </div>

              {/* Subheader banner */}
              <div className="mt-4 p-3 bg-pink-50/50 rounded-xl flex items-center justify-between border border-pink-100/60">
                <div>
                  <span className="text-[10px] font-bold tracking-wider text-pink-400 uppercase block">
                    EN YÜKSEK KATEGORİ
                  </span>
                  <span className="text-xs font-extrabold text-slate-800 block mt-0.5">
                    Kadın
                  </span>
                  <span className="text-[10px] text-slate-500 font-medium">782 kişi</span>
                </div>
                <div className="text-right">
                  <div className="text-[10px] font-bold text-pink-400 tracking-wider">KİŞİ &nbsp; TARİH</div>
                  <div className="text-xs font-extrabold text-pink-700 mt-0.5">
                    782 &nbsp; <span className="font-semibold text-pink-500">20.07.2026</span>
                  </div>
                </div>
              </div>

              {/* Donut Chart */}
              <div className="mt-4 py-2">
                <DonutChart data={CINSIYET_DAGILIMI} size={230} strokeWidth={44} />
              </div>
            </div>

            {/* Footer */}
            <div className="mt-4 pt-3 border-t border-slate-50 flex items-center gap-1.5 text-[11px] text-slate-400">
              <Clock className="w-3.5 h-3.5" />
              <span>Son güncelleme: 20.07.2026</span>
            </div>
          </div>

          {/* Card 4: Medeni Durum */}
          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xs flex flex-col justify-between">
            <div>
              {/* Header */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                  <Star className="w-4 h-4 fill-white text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-800">Medeni Durum</h3>
                  <p className="text-[11px] text-slate-400">Güncel personel sayılarına göre medeni durum dağılımı</p>
                </div>
              </div>

              {/* Subheader banner */}
              <div className="mt-4 p-3 bg-blue-50/50 rounded-xl flex items-center justify-between border border-blue-100/60">
                <div>
                  <span className="text-[10px] font-bold tracking-wider text-blue-400 uppercase block">
                    EN YÜKSEK KATEGORİ
                  </span>
                  <span className="text-xs font-extrabold text-slate-800 block mt-0.5">
                    Tanımsız
                  </span>
                  <span className="text-[10px] text-slate-500 font-medium">522 kişi</span>
                </div>
                <div className="text-right">
                  <div className="text-[10px] font-bold text-blue-400 tracking-wider">KİŞİ &nbsp; TARİH</div>
                  <div className="text-xs font-extrabold text-blue-800 mt-0.5">
                    522 &nbsp; <span className="font-semibold text-blue-600">20.07.2026</span>
                  </div>
                </div>
              </div>

              {/* Donut Chart */}
              <div className="mt-4 py-2">
                <DonutChart data={MEDENI_DURUM} size={230} strokeWidth={44} />
              </div>
            </div>

            {/* Footer */}
            <div className="mt-4 pt-3 border-t border-slate-50 flex items-center gap-1.5 text-[11px] text-slate-400">
              <Clock className="w-3.5 h-3.5" />
              <span>Son güncelleme: 20.07.2026</span>
            </div>
          </div>
        </div>
      ) : (
        /* Full Data Table View */
        <div className="bg-white rounded-2xl border border-slate-100 p-3.5 sm:p-5 shadow-xs">
          {/* Table Search & Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="relative w-full sm:flex-1 sm:min-w-[240px]">
              <input
                type="text"
                placeholder="Personel adı, unvan, birim veya il ara..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            </div>

            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              <select
                value={selectedFirmaFilter}
                onChange={(e) => setSelectedFirmaFilter(e.target.value)}
                className="text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="all">Tüm Firmalar</option>
                <option value="TÜRKİYE YEŞİLAY VAKFI">TÜRKİYE YEŞİLAY VAKFI</option>
                <option value="TÜRKİYE YEŞİLAY CEMİYETİ">TÜRKİYE YEŞİLAY CEMİYETİ</option>
                <option value="YEŞİLAY DANIŞMANLIK VE PAZARLAMA A.Ş.">YEŞİLAY DANIŞMANLIK VE PAZARLAMA A.Ş.</option>
                <option value="YEŞİLAY SPOR A.Ş.">YEŞİLAY SPOR A.Ş.</option>
                <option value="YEŞİLAY TEKNOLOJİ A.Ş.">YEŞİLAY TEKNOLOJİ A.Ş.</option>
              </select>

              <select
                value={selectedGenderFilter}
                onChange={(e) => setSelectedGenderFilter(e.target.value)}
                className="text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="all">Tüm Cinsiyetler</option>
                <option value="Kadın">Kadın</option>
                <option value="Erkek">Erkek</option>
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto rounded-xl border border-slate-100">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50/80 text-slate-600 font-bold border-b border-slate-200/60">
                <tr>
                  <th className="py-3 px-4">Sicil / ID</th>
                  <th className="py-3 px-4">Ad Soyad</th>
                  <th className="py-3 px-4">Firma</th>
                  <th className="py-3 px-4">Unvan</th>
                  <th className="py-3 px-4">Birim</th>
                  <th className="py-3 px-4">Öğrenim</th>
                  <th className="py-3 px-4">Cinsiyet</th>
                  <th className="py-3 px-4">Medeni Durum</th>
                  <th className="py-3 px-4">Şehir</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredPersonnel.map((person) => (
                  <tr key={person.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-2.5 px-4 font-mono font-medium text-slate-500">{person.id}</td>
                    <td className="py-2.5 px-4 font-bold text-slate-900">{person.adSoyad}</td>
                    <td className="py-2.5 px-4">
                      <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 text-slate-800">
                        {person.firma}
                      </span>
                    </td>
                    <td className="py-2.5 px-4 font-medium text-slate-700">{person.unvan}</td>
                    <td className="py-2.5 px-4 text-slate-600">{person.birim}</td>
                    <td className="py-2.5 px-4 text-slate-600">{person.ogrenim}</td>
                    <td className="py-2.5 px-4">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          person.cinsiyet === 'Kadın'
                            ? 'bg-pink-50 text-pink-700'
                            : 'bg-blue-50 text-blue-700'
                        }`}
                      >
                        {person.cinsiyet}
                      </span>
                    </td>
                    <td className="py-2.5 px-4 text-slate-600">{person.medeniDurum}</td>
                    <td className="py-2.5 px-4 text-slate-600">{person.sehir}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3 text-right text-[11px] text-slate-400">
            Toplam {filteredPersonnel.length} kayıt gösteriliyor
          </div>
        </div>
      )}
    </div>
  );
};
