import React, { useState } from 'react';
import { 
  X, 
  Tent, 
  MapPin, 
  Phone, 
  User, 
  Calendar, 
  Trees, 
  Award, 
  ShieldCheck, 
  CheckCircle2, 
  Compass, 
  Sparkles,
  ArrowRight,
  Maximize2,
  Camera,
  ChevronLeft,
  ChevronRight,
  Eye
} from 'lucide-react';
import { CAMP_CENTERS } from '../data/mockData';
import { CampCenter } from '../types';

const PHOTO_METADATA: Record<string, { title: string; subtitle: string; desc: string }> = {
  '/assets/aistudio/DJI_20260606185541_0187_D_f3f008ad.JPG': {
    title: 'Düzce Yaylagöl Kampüsü - Doğa ve Kuşbakışı Çekimi',
    subtitle: 'DJI Drone Hava Çekimi · 120 Dönüm Tabiat Alanı',
    desc: 'Yaylagöl göleti havzası, doğal çam ormanı ekosistemi, çadır kamp platformları ve ana idari yerleşkenin yüksek irtifa hava görünümü.'
  },
  '/assets/aistudio/DJI_20260606204245_0195_D_3d51bb5c.JPG': {
    title: 'Ahşap Konaklama Bungalovları & Doğa Tesisleri',
    subtitle: 'DJI Drone Yakın Çekim · 250 Yataklı Akıllı Ahşap Tesisler',
    desc: '4 mevsim konaklamaya uygun akıllı ahşap bungalovlar, grup çalışma atölyeleri ve doğayla iç içe yaşam alanları.'
  },
  '/assets/aistudio/DJI_20260606211919_0211_D_3ca35260.JPG': {
    title: 'Alacakaranlık & Kampüs Panoraması',
    subtitle: 'DJI Drone Alacakaranlık Çekimi · Gölyaka Havzası',
    desc: 'Gün batımı eşliğinde göl kıyısı amfi tiyatro, kamp ateşi etkinlik meydanı ve doğa ışıklandırmalı yerleşke panoraması.'
  }
};

interface KampMerkezleriModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCampId?: string;
  onSelectOnMap?: (provinceId: string) => void;
}

export const KampMerkezleriModal: React.FC<KampMerkezleriModalProps> = ({
  isOpen,
  onClose,
  initialCampId = 'duzce_yaylagol',
  onSelectOnMap,
}) => {
  const [selectedCampId, setSelectedCampId] = useState<string>(initialCampId);
  const [activeTab, setActiveTab] = useState<'genel' | 'fotograflar' | 'donanim' | 'programlar' | 'takvim'>('genel');
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState<number>(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);

  if (!isOpen) return null;

  const currentCamp: CampCenter = 
    CAMP_CENTERS.find((c) => c.id === selectedCampId) || CAMP_CENTERS[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl max-w-4xl w-full max-h-[94dvh] sm:max-h-[92vh] flex flex-col overflow-hidden border border-slate-100">
        {/* Top Header Bar */}
        <div className="p-4 sm:p-6 bg-gradient-to-r from-[#01352c] via-[#044a3e] to-[#0b5f50] text-white flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-teal-300 ring-1 ring-white/20 shadow-inner shrink-0">
              <Tent className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2]" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-base sm:text-xl font-extrabold tracking-tight">Yeşilay Kamp Merkezleri</h3>
                <span className="px-2 py-0.5 rounded-full bg-teal-400/20 text-teal-200 text-[10px] sm:text-xs font-bold border border-teal-300/30 whitespace-nowrap">
                  2 Resmi Ulusal & Doğa Kampüsü
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-emerald-100/75 mt-0.5 line-clamp-2 sm:line-clamp-none">
                Gençlerin bağımlılıklardan uzak, doğayla iç içe sağlıklı yaşam ve liderlik kamp merkezleri
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors shrink-0"
            title="Kapat"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Camp Switcher Segmented Control */}
        <div className="p-2.5 sm:p-3 bg-slate-50 border-b border-slate-200/80 flex items-center gap-2 shrink-0 overflow-x-auto">
          {CAMP_CENTERS.map((camp) => {
            const isSelected = camp.id === selectedCampId;
            return (
              <button
                key={camp.id}
                onClick={() => {
                  setSelectedCampId(camp.id);
                  setActiveTab('genel');
                }}
                className={`flex-1 min-w-[210px] sm:min-w-[240px] px-3 sm:px-4 py-2 sm:py-2.5 rounded-2xl text-left transition-all duration-200 flex items-center justify-between border ${
                  isSelected
                    ? 'bg-white border-teal-600 shadow-sm ring-2 ring-teal-500/15'
                    : 'bg-white/70 border-slate-200 text-slate-600 hover:bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div
                    data-no-randomize="true"
                    className={`w-9 h-9 rounded-xl flex items-center justify-center font-extrabold text-xs ${
                      isSelected
                        ? 'bg-teal-700 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {camp.plate}
                  </div>
                  <div>
                    <h4 className="font-extrabold text-xs text-slate-900 leading-tight">
                      {camp.name}
                    </h4>
                    <span className="text-[10px] text-slate-500">{camp.district}</span>
                  </div>
                </div>

                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    isSelected
                      ? 'bg-teal-50 text-teal-800 border border-teal-200'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {camp.capacity} Yatak
                </span>
              </button>
            );
          })}
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-3.5 sm:p-6 space-y-4 sm:space-y-5">
          {/* Hero Banner for Selected Camp */}
          <div className="rounded-2xl p-4 sm:p-5 bg-gradient-to-br from-teal-900 via-[#044a3e] to-[#01352c] text-white shadow-md relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 pointer-events-none flex items-center justify-center">
              <Tent className="w-56 h-56" />
            </div>

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-2.5">
                <span className="px-3 py-1 rounded-full bg-teal-400/25 text-teal-200 text-[11px] font-extrabold border border-teal-300/30 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-teal-300" />
                  {currentCamp.badge || 'Yeşilay Kampüsü'}
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-200 text-[11px] font-bold border border-emerald-400/30">
                  {currentCamp.status}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white mb-2">
                {currentCamp.fullName}
              </h2>

              <p className="text-xs sm:text-sm text-teal-100/85 leading-relaxed max-w-2xl mb-4">
                {currentCamp.aciklama}
              </p>

              {/* Action row */}
              <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-white/10 text-xs">
                <span className="text-emerald-200 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-teal-300" /> {currentCamp.adres}
                </span>
                {onSelectOnMap && (
                  <button
                    onClick={() => {
                      onSelectOnMap(currentCamp.provinceId);
                      onClose();
                    }}
                    className="ml-auto px-3.5 py-1.5 rounded-xl bg-white text-teal-900 hover:bg-teal-50 font-extrabold text-xs transition-colors flex items-center gap-1.5 shadow-sm"
                  >
                    <span>Haritada Göster</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Interactive Photo Showcase for Camp if photos exist */}
          {currentCamp.photos && currentCamp.photos.length > 0 && (
            <div className="bg-slate-900 rounded-3xl overflow-hidden border border-teal-800/40 shadow-xl text-white">
              <div className="relative aspect-video max-h-[360px] w-full overflow-hidden group">
                <img
                  src={currentCamp.photos[selectedPhotoIdx]}
                  alt={PHOTO_METADATA[currentCamp.photos[selectedPhotoIdx]]?.title || currentCamp.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/30 pointer-events-none" />

                {/* Top Badges */}
                <div className="absolute top-2.5 sm:top-3.5 left-2.5 sm:left-3.5 right-2.5 sm:right-3.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                    <span className="px-2.5 sm:px-3 py-1 rounded-full bg-teal-500/90 text-white text-[10px] sm:text-[11px] font-black tracking-wide flex items-center gap-1.5 shadow-md">
                      <Camera className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      <span className="hidden sm:inline">DJI Drone Hava Çekimi · Düzce Yaylagöl</span>
                      <span className="sm:hidden">Düzce Yaylagöl</span>
                    </span>
                    <span className="px-2 sm:px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white/90 text-[10px] sm:text-[11px] font-bold border border-white/20">
                      {selectedPhotoIdx + 1} / {currentCamp.photos.length}
                    </span>
                  </div>

                  <button
                    onClick={() => setIsLightboxOpen(true)}
                    className="px-2.5 sm:px-3 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 backdrop-blur-md text-white text-[11px] sm:text-xs font-bold transition-all flex items-center gap-1.5 border border-white/30 shadow-lg whitespace-nowrap"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Tam Ekran Büyüt</span>
                    <span className="sm:hidden">Büyüt</span>
                  </button>
                </div>

                {/* Arrow Nav buttons on photo */}
                {currentCamp.photos.length > 1 && (
                  <>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedPhotoIdx((prev) => (prev - 1 + currentCamp.photos!.length) % currentCamp.photos!.length);
                      }}
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 backdrop-blur-md text-white flex items-center justify-center transition-all opacity-80 hover:opacity-100 border border-white/20 shadow-lg"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedPhotoIdx((prev) => (prev + 1) % currentCamp.photos!.length);
                      }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 backdrop-blur-md text-white flex items-center justify-center transition-all opacity-80 hover:opacity-100 border border-white/20 shadow-lg"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}

                {/* Bottom Caption on Photo */}
                <div className="absolute bottom-3.5 left-4 right-4">
                  <h4 className="text-sm sm:text-base font-black text-white drop-shadow-md">
                    {PHOTO_METADATA[currentCamp.photos[selectedPhotoIdx]]?.title || `${currentCamp.name} Görseli ${selectedPhotoIdx + 1}`}
                  </h4>
                  <p className="text-xs text-teal-100/90 line-clamp-2 mt-0.5 max-w-2xl drop-shadow-sm">
                    {PHOTO_METADATA[currentCamp.photos[selectedPhotoIdx]]?.desc || currentCamp.aciklama}
                  </p>
                </div>
              </div>

              {/* Thumbnails row */}
              <div className="p-3 bg-slate-900/95 flex items-center gap-3 overflow-x-auto border-t border-white/10">
                <span className="text-[11px] font-extrabold text-teal-300 uppercase tracking-wider shrink-0 ml-1">
                  Kareler:
                </span>
                {currentCamp.photos.map((photo, pIdx) => {
                  const isCur = pIdx === selectedPhotoIdx;
                  return (
                    <button
                      key={pIdx}
                      onClick={() => setSelectedPhotoIdx(pIdx)}
                      className={`relative flex items-center gap-2.5 p-1.5 rounded-xl border text-left transition-all shrink-0 ${
                        isCur
                          ? 'bg-teal-900/80 border-teal-400 ring-2 ring-teal-400/40 text-white'
                          : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-800 hover:border-slate-500'
                      }`}
                    >
                      <div className="w-14 h-10 rounded-lg overflow-hidden shrink-0 border border-white/10">
                        <img src={photo} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="pr-2 max-w-[170px]">
                        <span className="text-[11px] font-extrabold block truncate">
                          {pIdx === 0 ? '1. Doğa & Kampüs' : pIdx === 1 ? '2. Ahşap Bungalovlar' : '3. Alacakaranlık'}
                        </span>
                        <span className="text-[9px] text-teal-200/70 block truncate">
                          DJI Drone Çekimi
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quick Metrics 4 Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 text-center">
              <span className="text-[10px] font-semibold text-slate-400 block uppercase tracking-wider">
                Yatak Kapasitesi
              </span>
              <span className="text-xl font-black text-slate-900 block mt-0.5">
                {currentCamp.capacity} Kişi
              </span>
              <span className="text-[10px] text-teal-700 font-bold block mt-0.5">
                İklimlendirmeli Odalar
              </span>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 text-center">
              <span className="text-[10px] font-semibold text-slate-400 block uppercase tracking-wider">
                Çadır Kampı
              </span>
              <span className="text-xl font-black text-teal-800 block mt-0.5">
                {currentCamp.tentCapacity} Çadır
              </span>
              <span className="text-[10px] text-slate-500 font-medium block mt-0.5">
                Özel Platformlar
              </span>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 text-center">
              <span className="text-[10px] font-semibold text-slate-400 block uppercase tracking-wider">
                Yerleşke Alanı
              </span>
              <span className="text-lg font-black text-slate-900 block mt-0.5 truncate">
                {currentCamp.totalArea.split(' ')[0]}
              </span>
              <span className="text-[10px] text-slate-500 font-medium block mt-0.5">
                Tabiat & Havza
              </span>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 text-center">
              <span className="text-[10px] font-semibold text-slate-400 block uppercase tracking-wider">
                Kamp Odak Türü
              </span>
              <span className="text-xs font-black text-emerald-800 block mt-1.5 leading-tight">
                {currentCamp.type}
              </span>
            </div>
          </div>

          {/* Sub Navigation Tabs */}
          <div className="flex border-b border-slate-200 gap-4 text-xs font-bold overflow-x-auto">
            <button
              onClick={() => setActiveTab('genel')}
              className={`pb-2.5 transition-colors relative whitespace-nowrap ${
                activeTab === 'genel'
                  ? 'text-teal-800 border-b-2 border-teal-700'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Öne Çıkan Özellikler
            </button>
            {currentCamp.photos && currentCamp.photos.length > 0 && (
              <button
                onClick={() => setActiveTab('fotograflar')}
                className={`pb-2.5 transition-colors relative flex items-center gap-1.5 whitespace-nowrap ${
                  activeTab === 'fotograflar'
                    ? 'text-teal-800 border-b-2 border-teal-700'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Camera className="w-3.5 h-3.5 text-teal-600" />
                <span>Fotoğraflar ({currentCamp.photos.length})</span>
              </button>
            )}
            <button
              onClick={() => setActiveTab('donanim')}
              className={`pb-2.5 transition-colors relative whitespace-nowrap ${
                activeTab === 'donanim'
                  ? 'text-teal-800 border-b-2 border-teal-700'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Tesis Donanımları & Alanlar
            </button>
            <button
              onClick={() => setActiveTab('programlar')}
              className={`pb-2.5 transition-colors relative whitespace-nowrap shrink-0 ${
                activeTab === 'programlar'
                  ? 'text-teal-800 border-b-2 border-teal-700'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Uygulanan Programlar & Atölyeler
            </button>
            <button
              onClick={() => setActiveTab('takvim')}
              className={`pb-2.5 transition-colors relative whitespace-nowrap shrink-0 ${
                activeTab === 'takvim'
                  ? 'text-teal-800 border-b-2 border-teal-700'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              2026 Kamp Dönemleri & Kontenjan
            </button>
          </div>

          {/* Tab 1: Genel Özellikler */}
          {activeTab === 'genel' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {currentCamp.ozellikler.map((item, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl bg-slate-50/80 border border-slate-100 flex items-start gap-2.5 text-xs text-slate-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>

              {/* Coordinator and Safety Notice */}
              <div className="bg-teal-50/60 rounded-2xl p-4 border border-teal-200/80 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div>
                  <h5 className="font-extrabold text-teal-950 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-teal-700" /> 7/24 Güvenli Kamp Ortamı
                  </h5>
                  <p className="text-slate-600 text-[11px] mt-0.5">
                    Tüm kamp merkezlerimizde sürekli hekim, ilk yardım uzmanları, cankurtaran ve güvenlik personeli görev yapmaktadır.
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-[11px] text-slate-500 block">Kamp Direktörü / Koordinatörü</span>
                  <span className="font-black text-slate-900 text-xs block">{currentCamp.koordinator}</span>
                  <span className="text-teal-700 font-bold text-[11px] block">{currentCamp.iletisim}</span>
                </div>
              </div>
            </div>
          )}

          {/* Tab: Fotoğraflar Galerisi (Detaylı Kartlar) */}
          {activeTab === 'fotograflar' && currentCamp.photos && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="font-extrabold text-sm text-slate-900">
                    {currentCamp.fullName} — Profesyonel Drone & Saha Görselleri
                  </h4>
                  <p className="text-xs text-slate-500">
                    Yaylagöl Gölyaka tabiat alanı ve Yeşilay kamp yerleşkesine ait yüksek çözünürlüklü hava çekimleri
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-teal-50 text-teal-800 border border-teal-200 text-xs font-bold">
                  {currentCamp.photos.length} Yüksek Çözünürlüklü Kare
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                {currentCamp.photos.map((photo, idx) => {
                  const meta = PHOTO_METADATA[photo];
                  return (
                    <div
                      key={idx}
                      className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all group flex flex-col"
                    >
                      <div 
                        onClick={() => {
                          setSelectedPhotoIdx(idx);
                          setIsLightboxOpen(true);
                        }}
                        className="relative h-44 overflow-hidden cursor-pointer"
                      >
                        <img
                          src={photo}
                          alt={meta?.title || 'Kamp Fotoğrafı'}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity flex items-end p-2.5">
                          <span className="text-[10px] font-bold text-teal-300 bg-black/60 px-2 py-0.5 rounded-md border border-white/20">
                            {meta?.subtitle || 'DJI Drone Hava Çekimi'}
                          </span>
                        </div>
                        <div className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                          <Maximize2 className="w-3.5 h-3.5" />
                        </div>
                      </div>

                      <div className="p-3.5 flex-1 flex flex-col justify-between">
                        <div>
                          <h5 className="font-extrabold text-xs text-slate-900 mb-1">
                            {meta?.title || `Fotoğraf ${idx + 1}`}
                          </h5>
                          <p className="text-[11px] text-slate-600 leading-relaxed">
                            {meta?.desc || currentCamp.aciklama}
                          </p>
                        </div>

                        <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">
                          <span className="text-[10px] text-slate-400 font-semibold">Gölyaka / Düzce</span>
                          <button
                            onClick={() => {
                              setSelectedPhotoIdx(idx);
                              setIsLightboxOpen(true);
                            }}
                            className="text-teal-700 hover:text-teal-800 text-[11px] font-bold flex items-center gap-1"
                          >
                            <Eye className="w-3 h-3" />
                            <span>Büyüt</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Tab 2: Donanım & Tesisler */}
          {activeTab === 'donanim' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentCamp.donanimlar.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex items-start gap-3"
                >
                  <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  <div>
                    <h5 className="font-extrabold text-slate-900 text-xs">{item.label}</h5>
                    <p className="text-slate-600 text-[11px] mt-0.5 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Tab 3: Programlar */}
          {activeTab === 'programlar' && (
            <div className="space-y-3">
              <p className="text-xs text-slate-600">
                Kamplarda uzman psikologlar, spor eğitmenleri ve gençlik liderleri eşliğinde uygulanan tematik gelişim modülleri:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {currentCamp.etkinlikler.map((etk, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-gradient-to-r from-slate-50 to-teal-50/30 border border-slate-200/70 text-xs flex items-center gap-2.5"
                  >
                    <span className="w-6 h-6 rounded-lg bg-teal-700 text-white flex items-center justify-center font-bold text-[10px] shrink-0">
                      {idx + 1}
                    </span>
                    <span className="font-semibold text-slate-800">{etk}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 4: Takvim & Kontenjan */}
          {activeTab === 'takvim' && (
            <div className="space-y-3">
              <div className="space-y-2">
                {currentCamp.donemler.map((d, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-white border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-800 flex items-center justify-center font-bold">
                        <Calendar className="w-5 h-5" />
                      </div>
                      <div>
                        <h5 className="font-extrabold text-slate-900 text-xs">{d.ad}</h5>
                        <span className="text-[11px] text-slate-500">{d.tarih}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 block">Hedef Kontenjan</span>
                        <span className="font-extrabold text-slate-900 text-xs">{d.kontenjan} Katılımcı</span>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                          d.durum === 'Kayıtlar Açık'
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                            : d.durum === 'Kontenjan Dolmak Üzere'
                            ? 'bg-amber-100 text-amber-800 border border-amber-300'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {d.durum}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-3 sm:p-4 bg-slate-50 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>Yeşilay Bilgi Yönetim Sistemi · Kamp Merkezleri Portali</span>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            {onSelectOnMap && (
              <button
                onClick={() => {
                  onSelectOnMap(currentCamp.provinceId);
                  onClose();
                }}
                className="px-3.5 sm:px-4 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-800 font-bold text-xs transition-colors flex items-center gap-1.5 whitespace-nowrap"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Haritada Seç</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="px-4 sm:px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs transition-colors whitespace-nowrap"
            >
              Kapat
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Fullscreen Camp Photos */}
      {isLightboxOpen && currentCamp.photos && currentCamp.photos.length > 0 && (
        <div 
          onClick={() => setIsLightboxOpen(false)}
          className="fixed inset-0 z-60 bg-black/95 backdrop-blur-md flex flex-col items-center justify-between p-4 sm:p-6 animate-in fade-in duration-200"
        >
          {/* Top Control Bar */}
          <div 
            onClick={(e) => e.stopPropagation()} 
            className="w-full max-w-5xl flex items-center justify-between text-white py-2"
          >
            <div>
              <h4 className="font-extrabold text-sm sm:text-base text-white">
                {PHOTO_METADATA[currentCamp.photos[selectedPhotoIdx]]?.title || currentCamp.fullName}
              </h4>
              <p className="text-xs text-teal-300">
                {PHOTO_METADATA[currentCamp.photos[selectedPhotoIdx]]?.subtitle || 'Düzce Yaylagöl Kamp Merkezi'}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-white/70 bg-white/10 px-3 py-1 rounded-full">
                {selectedPhotoIdx + 1} / {currentCamp.photos.length}
              </span>
              <button
                onClick={() => setIsLightboxOpen(false)}
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Main Photo in Lightbox */}
          <div 
            onClick={(e) => e.stopPropagation()} 
            className="relative flex-1 max-w-5xl w-full flex items-center justify-center py-2"
          >
            <img
              src={currentCamp.photos[selectedPhotoIdx]}
              alt="Kamp Görseli"
              className="max-h-[75vh] max-w-full object-contain rounded-2xl shadow-2xl border border-white/10"
            />

            {/* Prev/Next arrows in Lightbox */}
            {currentCamp.photos.length > 1 && (
              <>
                <button
                  onClick={() => setSelectedPhotoIdx((prev) => (prev - 1 + currentCamp.photos!.length) % currentCamp.photos!.length)}
                  className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center border border-white/20 transition-all shadow-lg"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={() => setSelectedPhotoIdx((prev) => (prev + 1) % currentCamp.photos!.length)}
                  className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center border border-white/20 transition-all shadow-lg"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>

          {/* Bottom Thumbnails Strip in Lightbox */}
          <div 
            onClick={(e) => e.stopPropagation()} 
            className="w-full max-w-5xl flex items-center justify-center gap-3 pt-2"
          >
            {currentCamp.photos.map((p, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedPhotoIdx(idx)}
                className={`w-16 h-12 rounded-xl overflow-hidden border-2 transition-all ${
                  idx === selectedPhotoIdx
                    ? 'border-teal-400 scale-105 shadow-lg'
                    : 'border-white/30 opacity-60 hover:opacity-100'
                }`}
              >
                <img src={p} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
