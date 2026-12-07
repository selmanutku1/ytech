import React, { useMemo, useState } from 'react';
import { Users, ChevronDown, ChevronRight, Building, Award, Search, UserCheck } from 'lucide-react';
import { useDataRandomizer } from '../../../context/RandomizerContext';
import { jitterInt } from '../../../utils/dataRandomizer';

interface OrgNode {
  id: string;
  title: string;
  unvan: string;
  headcount: number;
  type: 'executive' | 'board' | 'directorate' | 'company' | 'department';
  children?: OrgNode[];
}

const ORG_DATA: OrgNode = {
  id: 'baskan',
  title: 'Genel Başkan & Mütevelli Heyeti',
  unvan: 'Yeşilay Genel Başkanı',
  headcount: 1420,
  type: 'board',
  children: [
    {
      id: 'yonetim_kurulu',
      title: 'Yönetim Kurulu & İcra Heyeti',
      unvan: 'Yönetim Kurulu Başkanlığı · İcra Heyeti',
      headcount: 12,
      type: 'board',
      children: [
        {
          id: 'genel_sekreterlik',
          title: 'Genel Sekreterlik & Genel Müdürlük',
          unvan: 'Genel Sekreter',
          headcount: 848,
          type: 'executive',
          children: [
            {
              id: 'ik_direktorlugu',
              title: 'İnsan Kıymetleri Direktörlüğü',
              unvan: 'İK Direktörü',
              headcount: 24,
              type: 'directorate',
              children: [
                { id: 'ise_alim', title: 'İşe Alım ve Yetenek Yönetimi', unvan: 'Birim Müdürü', headcount: 8, type: 'department' },
                { id: 'akademi', title: 'Yeşilay Akademi & Eğitim Birimi', unvan: 'Eğitim Müdürü', headcount: 10, type: 'department' },
                { id: 'ozluk', title: 'Bordro & Özlük İşleri Birimi', unvan: 'Birim Sorumlusu', headcount: 6, type: 'department' },
              ]
            },
            {
              id: 'yedam_koor',
              title: 'YEDAM Genel Koordinatörlüğü',
              unvan: 'Klinik Direktör',
              headcount: 512,
              type: 'directorate',
              children: [
                { id: 'psikolojik_hizmetler', title: 'Psikososyal Destek Hizmetleri', unvan: 'Klinik Süpervizör', headcount: 280, type: 'department' },
                { id: 'sosyal_hizmet', title: 'Sosyal Hizmet & Vaka Takip', unvan: 'Vaka Koordinatörü', headcount: 180, type: 'department' },
                { id: '115_cagri', title: '115 Danışma Hattı Merkezi', unvan: 'Operasyon Şefi', headcount: 52, type: 'department' },
              ]
            },
            {
              id: 'paydas_direktorluk',
              title: 'Paydaş İlişkiler & Proje Yönetimi',
              unvan: 'Direktör',
              headcount: 38,
              type: 'directorate',
            },
            {
              id: 'mali_isler',
              title: 'Mali İşler & Satın Alma Direktörlüğü',
              unvan: 'Mali İşler Direktörü',
              headcount: 42,
              type: 'directorate',
            }
          ]
        },
        {
          id: 'istirakler_koor',
          title: 'İktisadi İşletmeler & İştirakler Koordinasyonu',
          unvan: 'İştirakler Koordinatörü',
          headcount: 259,
          type: 'executive',
          children: [
            {
              id: 'danismanlik_as',
              title: 'Yeşilay Danışmanlık ve Pazarlama A.Ş.',
              unvan: 'Genel Müdür',
              headcount: 112,
              type: 'company',
            },
            {
              id: 'spor_as_node',
              title: 'Yeşilay Spor A.Ş.',
              unvan: 'Genel Müdür',
              headcount: 78,
              type: 'company',
            },
            {
              id: 'teknoloji_as_node',
              title: 'Yeşilay Teknoloji A.Ş.',
              unvan: 'Genel Müdür',
              headcount: 69,
              type: 'company',
            }
          ]
        }
      ]
    }
  ]
};

export const OrganizasyonSemasi: React.FC = () => {
  const { randomSeed } = useDataRandomizer();
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedNodes, setExpandedNodes] = useState<Record<string, boolean>>({
    baskan: true,
    yonetim_kurulu: true,
    genel_sekreterlik: true,
    istirakler_koor: true,
    ik_direktorlugu: true,
    yedam_koor: false,
  });

  const orgData = useMemo(() => {
    if (!randomSeed) return ORG_DATA;
    const cloneAndRandomize = (node: OrgNode): OrgNode => {
      if (!node.children || node.children.length === 0) {
        return {
          ...node,
          headcount: jitterInt(node.headcount, randomSeed, `org_${node.id}`, 0.72, 1.38, 4),
        };
      }
      const nextChildren = node.children.map(cloneAndRandomize);
      const childSum = nextChildren.reduce((acc, c) => acc + c.headcount, 0);
      const nextCount =
        node.id === 'yonetim_kurulu'
          ? jitterInt(node.headcount, randomSeed, `org_${node.id}`, 0.75, 1.35, 9)
          : Math.max(childSum, jitterInt(Math.max(node.headcount, childSum), randomSeed, `org_${node.id}`, 0.92, 1.15, childSum));
      return {
        ...node,
        headcount: nextCount,
        children: nextChildren,
      };
    };
    return cloneAndRandomize(ORG_DATA);
  }, [randomSeed]);

  const totalStaff = orgData.headcount;
  const yedamStaff = orgData.children?.[0]?.children?.[0]?.children?.[1]?.headcount ?? 512;
  const companyStaff = orgData.children?.[0]?.children?.[1]?.headcount ?? 259;

  const toggleNode = (id: string) => {
    setExpandedNodes(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const renderTree = (node: OrgNode, level = 0) => {
    const isExpanded = expandedNodes[node.id] ?? true;
    const hasChildren = node.children && node.children.length > 0;

    return (
      <div key={node.id} className="flex flex-col">
        {/* Node card */}
        <div
          className={`flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 p-3 sm:p-3.5 rounded-2xl border transition-all ${
            level === 0
              ? 'bg-[#013a30] text-white border-emerald-900 shadow-md'
              : level === 1
              ? 'bg-[#eaf4ed] text-[#064e3b] border-emerald-300 font-bold shadow-xs'
              : node.type === 'company'
              ? 'bg-blue-50/70 border-blue-200 text-blue-900'
              : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800'
          }`}
        >
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
            {hasChildren ? (
              <button
                onClick={() => toggleNode(node.id)}
                className={`p-1 rounded-lg transition-colors shrink-0 ${
                  level === 0 ? 'hover:bg-white/10 text-white' : 'hover:bg-slate-200 text-slate-500'
                }`}
              >
                {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </button>
            ) : (
              <div className="w-5 sm:w-6 shrink-0" />
            )}

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span className="text-xs font-bold leading-tight">{node.title}</span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-bold whitespace-nowrap ${
                    level === 0
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {node.headcount} Kişi
                </span>
              </div>
              <p className={`text-[11px] mt-0.5 font-medium ${level === 0 ? 'text-emerald-200' : 'text-slate-500'}`}>
                {node.unvan}
              </p>
            </div>
          </div>

          <div className="shrink-0 pl-7 sm:pl-3">
            <span
              className={`text-[9px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded-md ${
                node.type === 'company'
                  ? 'bg-blue-100 text-blue-800'
                  : node.type === 'board'
                  ? 'bg-emerald-800 text-emerald-100'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {node.type}
            </span>
          </div>
        </div>

        {/* Children nodes */}
        {hasChildren && isExpanded && (
          <div className="relative pl-3 sm:pl-6 pt-2 pb-1 space-y-2 border-l border-emerald-300 ml-2.5 sm:ml-6">
            {node.children!.map(child => renderTree(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex-1 p-3.5 sm:p-6 overflow-y-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-5 sm:mb-6">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
            Organizasyon Şeması
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            İnsan Kıymetleri · Genel Merkez ve İştirakler Teşkilat Ağacı
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="px-3 py-1.5 bg-emerald-50 text-emerald-800 text-xs font-bold rounded-xl border border-emerald-200 tabular-nums">
            Toplam Teşkilat: {totalStaff.toLocaleString('tr-TR')} Personel
          </span>
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div data-native-randomized="true" className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-5 sm:mb-6">
        <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-100 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400">Genel Merkez Direktörlükleri</span>
          <p className="text-xl sm:text-2xl font-extrabold text-[#00473e] mt-1">
            {jitterInt(8, randomSeed, 'org_dir_cnt', 0.75, 1.35, 6)} Direktörlük
          </p>
          <span className="text-[10px] text-slate-500 mt-1 block">Yönetim ve İdari Kadro</span>
        </div>
        <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-100 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400">YEDAM Saha Teşkilatı</span>
          <p className="text-xl sm:text-2xl font-extrabold text-purple-700 mt-1 tabular-nums">{yedamStaff.toLocaleString('tr-TR')} Uzman</p>
          <span className="text-[10px] text-purple-600 font-semibold mt-1 block">
            {jitterInt(114, randomSeed, 'org_yedam_cnt', 0.85, 1.2, 90)} Merkezde Aktif
          </span>
        </div>
        <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-100 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400">İştirak Şirketleri</span>
          <p className="text-xl sm:text-2xl font-extrabold text-blue-700 mt-1 tabular-nums">3 İştirak ({companyStaff.toLocaleString('tr-TR')} Kişi)</p>
          <span className="text-[10px] text-blue-600 font-semibold mt-1 block">Danışmanlık, Spor, Teknoloji</span>
        </div>
        <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-100 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400">Gönüllü & İl Temsilcilikleri</span>
          <p className="text-xl sm:text-2xl font-extrabold text-emerald-600 mt-1 tabular-nums">
            81 İl · {jitterInt(120, randomSeed, 'org_sube_cnt', 0.85, 1.2, 95)} Şube
          </p>
          <span className="text-[10px] text-emerald-700 font-semibold mt-1 block tabular-nums">
            {jitterInt(120000, randomSeed, 'org_vol_cnt', 0.75, 1.35, 80000).toLocaleString('tr-TR')}+ Aktif Gönüllü
          </span>
        </div>
      </div>

      {/* Interactive Organizational Tree */}
      <div data-native-randomized="true" className="bg-white rounded-2xl border border-slate-100 p-3.5 sm:p-6 shadow-xs">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold text-slate-700">Hiyerarşik Yönetim Ağacı</span>
          <div className="flex gap-2 text-xs">
            <button
              onClick={() => setExpandedNodes({
                baskan: true,
                yonetim_kurulu: true,
                genel_sekreterlik: true,
                istirakler_koor: true,
                ik_direktorlugu: true,
                yedam_koor: true,
              })}
              className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-600 font-semibold"
            >
              Tümünü Aç
            </button>
            <button
              onClick={() => setExpandedNodes({ baskan: true })}
              className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-600 font-semibold"
            >
              Tümünü Kapat
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {renderTree(orgData)}
        </div>
      </div>
    </div>
  );
};
