import { ProvinceData } from '../../types';
import {
  ADDICTION_TYPES,
  YEDAM_PERIOD_OPTIONS,
  YedamPeriodKey,
  getAggregatedYedamStats,
  getYedamStatsForProvince,
} from '../../data/yedamDanisanData';
import {
  getGencYesilayForProvince,
  getProvinceGencYesilayDetails,
} from '../../data/gencYesilayData';
import {
  UYEF_CONTINENT_ORDER,
  UYEF_COUNTRIES,
  UyefContinent,
  getUyefCountryStats,
} from '../../data/uyefCountriesData';
import {
  formatCurrencyTL,
  formatMillionsTL,
  getBagisNationalTotals,
  getBagisStatsForProvince,
  getDonationCampaigns,
  getDonationChannels,
  getMonthlyDonationSeries,
  getMonthlySmsSeries,
  getSmsKeywordCampaigns,
  getSmsOperatorStats,
  getSponsorshipPortfolio,
} from '../../data/bagisSponsorlukData';
import {
  CAMP_CENTERS,
  CINSIYET_DAGILIMI,
  COMPANIES_DATA,
  FIRMA_DAGILIMI,
  OGRENIM_DURUMU,
  PROTOCOLS_LIST,
} from '../../data/mockData';
import { PROVINCE_DISTRICTS_MAP } from '../../data/turkeyDistrictsData';
import { TADILAT_KURULUM_PROJELERI } from '../../data/insaiProjelerData';
import { jitterInt } from '../../utils/dataRandomizer';
import { ReportScope, ReportSubScope, TURKEY_REGIONS } from './reportTypes';

export interface GenericReportRow {
  id: string;
  rowType: 'province' | 'uyef' | 'gm';
  provinceRef?: ProvinceData;
  uyefCountryId?: string;
  [key: string]: string | number | ProvinceData | undefined;
}

export interface ReportDatasetResult {
  rows: GenericReportRow[];
  kpis: { label: string; value: string; sub: string; tone?: 'emerald' | 'slate' }[];
  groupChartTitle: string;
  groupBars: { label: string; value: number; sub: string }[];
  topChartTitle: string;
  topMetricKey: string;
  topLabelKey: string;
  secondarySectionTitle: string;
  secondaryHighlights: { label: string; value: string; detail: string; pct?: number; barBg?: string }[];
}

export function buildReportDataset(params: {
  scope: ReportScope;
  subReport?: ReportSubScope;
  provinces: ProvinceData[];
  period: YedamPeriodKey;
  regionFilter: string;
  provinceFilter?: string;
  districtFilter?: string;
  continentFilter: UyefContinent | 'all';
  randomSeed: number;
}): ReportDatasetResult {
  const {
    scope,
    subReport = 'tumu',
    provinces,
    period,
    regionFilter,
    provinceFilter = 'all',
    districtFilter = 'all',
    continentFilter,
    randomSeed,
  } = params;
  const periodOption = YEDAM_PERIOD_OPTIONS.find((p) => p.id === period) || YEDAM_PERIOD_OPTIONS[0];
  const pFactor = periodOption.factor;

  const rnd = (val: number, key: string, minVal = 1) =>
    randomSeed ? jitterInt(val, randomSeed, `rep_${scope}_${key}`, 0.78, 1.28, minVal) : val;

  const rndPeriod = (val: number, key: string, minVal = 1) =>
    Math.max(minVal, Math.round(rnd(val, key, minVal) * pFactor));

  const selectedProvince =
    provinceFilter !== 'all' ? provinces.find((p) => p.id === provinceFilter || p.name === provinceFilter) : undefined;

  const filteredProvinces = provinces.filter((p) => {
    if (selectedProvince && p.id !== selectedProvince.id) return false;
    if (regionFilter !== 'all' && p.region !== regionFilter) return false;
    return true;
  });

  const yedamAgg = selectedProvince
    ? (() => {
        const st = getYedamStatsForProvince(selectedProvince, period);
        return {
          toplamDanisan: st.toplamDanisan,
          merkezSayisi: selectedProvince.yedamCount || 1,
          ilSayisi: 1,
          ilkKezBasvuran: st.ilkKezBasvuran,
          ilkKezOrani: st.toplamDanisan > 0 ? (st.ilkKezBasvuran / st.toplamDanisan) * 100 : 0,
          operasyon: st.operasyon,
          bagimliliklar: st.bagimliliklar,
        };
      })()
    : getAggregatedYedamStats({
        region: regionFilter === 'all' ? 'all' : regionFilter,
        period,
      });

  // =========================================================================
  // 1. UYEF (70 ÜLKE)
  // =========================================================================
  if (scope === 'uyef') {
    const uyefAll = UYEF_COUNTRIES.map((country) => {
      const st = getUyefCountryStats(country, randomSeed);
      return {
        country,
        representatives: st.representatives,
        localBranches: st.localBranches,
        annualActivityVolume: Math.max(1, Math.round(st.annualActivityVolume * pFactor)),
        volunteers: st.volunteers,
        programs: st.programs,
        annualReach: Math.round(st.annualReach * pFactor),
      };
    });

    const filtered = uyefAll.filter((u) =>
      continentFilter === 'all' ? true : u.country.continent === continentFilter
    );

    const rows: GenericReportRow[] = filtered.map((item) => ({
      id: item.country.id,
      rowType: 'uyef',
      uyefCountryId: item.country.id,
      name: item.country.name,
      continent: item.country.continent,
      capital: item.country.capital,
      foundingYear: item.country.foundingYear,
      representatives: item.representatives,
      localBranches: item.localBranches,
      annualActivityVolume: item.annualActivityVolume,
      volunteers: item.volunteers,
      programs: item.programs,
      annualReach: item.annualReach,
    }));

    const totalRep = filtered.reduce((s, r) => s + r.representatives, 0);
    const totalAct = filtered.reduce((s, r) => s + r.annualActivityVolume, 0);
    const totalVol = filtered.reduce((s, r) => s + r.volunteers, 0);
    const totalReach = filtered.reduce((s, r) => s + r.annualReach, 0);
    const totalBranches = filtered.reduce((s, r) => s + r.localBranches, 0);

    const eraDefs = [
      { label: '1920 – 2014 (Öncü Dönem)', min: 1900, max: 2014 },
      { label: '2015 – 2017 (İlk Yayılım)', min: 2015, max: 2017 },
      { label: '2018 – 2020 (Küresel Büyüme)', min: 2018, max: 2020 },
      { label: '2021 – 2026 (Yeni Temsilcilikler)', min: 2021, max: 2030 },
    ];

    return {
      rows,
      kpis: [
        {
          label: 'UYEF Ülke Temsilciliği',
          value: filtered.length.toLocaleString('tr-TR'),
          sub: continentFilter === 'all' ? '6 Kıta Kapsamı' : `${continentFilter} Kıtası`,
          tone: 'emerald',
        },
        {
          label: 'Toplam Temsilci',
          value: totalRep.toLocaleString('tr-TR'),
          sub: `${totalBranches.toLocaleString('tr-TR')} yerel şube & ofis`,
        },
        {
          label: 'Dönem Faaliyet Hacmi',
          value: totalAct.toLocaleString('tr-TR'),
          sub: `${periodOption.label} · Ort. ${
            filtered.length ? Math.round(totalAct / filtered.length) : 0
          }/ülke`,
        },
        {
          label: 'Uluslararası Gönüllü',
          value: totalVol.toLocaleString('tr-TR'),
          sub: `${totalReach.toLocaleString('tr-TR')} kişiye erişim`,
        },
      ],
      groupChartTitle: 'Kıtalara Göre Faaliyet Hacmi',
      groupBars: UYEF_CONTINENT_ORDER.map((cont) => {
        const list = uyefAll.filter((u) => u.country.continent === cont);
        return {
          label: cont,
          value: list.reduce((s, r) => s + r.annualActivityVolume, 0),
          sub: `${list.length} ülke · ${list.reduce((s, r) => s + r.representatives, 0)} temsilci`,
        };
      }).sort((a, b) => b.value - a.value),
      topChartTitle: 'En Yüksek Faaliyet Hacmine Sahip İlk 10 Ülke',
      topMetricKey: 'annualActivityVolume',
      topLabelKey: 'name',
      secondarySectionTitle: 'UYEF Dönemlere Göre Kuruluş Yayılımı',
      secondaryHighlights: eraDefs.map((era) => {
        const count = UYEF_COUNTRIES.filter(
          (c) => c.foundingYear >= era.min && c.foundingYear <= era.max
        ).length;
        const pct = Math.round((count / UYEF_COUNTRIES.length) * 100);
        return {
          label: era.label,
          value: `${count} Ülke`,
          detail: `Toplam ağın %${pct}’i`,
          pct,
          barBg: 'bg-cyan-600',
        };
      }),
    };
  }

  // =========================================================================
  // 2. REHAB MERKEZLERİ
  // =========================================================================
  if (scope === 'rehap') {
    const rehabRows: GenericReportRow[] = [];
    for (const prov of filteredProvinces) {
      if (prov.rehaplar && prov.rehaplar.length > 0) {
        prov.rehaplar.forEach((r, idx) => {
          const dolulukNum = parseInt(r.doluluk.replace(/[^0-9]/g, ''), 10) || 88;
          const cap = rnd(r.kapasite, `${prov.id}_cap_${idx}`, 18);
          const doluluk = Math.min(99, Math.max(68, rnd(dolulukNum, `${prov.id}_dol_${idx}`, 68)));
          const yillikDanisan = rndPeriod(Math.round(cap * 4.6), `${prov.id}_dan_${idx}`, 12);
          const uzmanKadro = rnd(Math.round(cap * 0.65), `${prov.id}_uzm_${idx}`, 10);
          rehabRows.push({
            id: `rehap_${prov.id}_${idx}`,
            rowType: 'province',
            provinceRef: prov,
            plate: prov.plate,
            name: r.name,
            ilAdi: prov.name,
            region: prov.region,
            kapasite: cap,
            dolulukOrani: doluluk,
            yillikDanisan,
            uzmanKadro,
          });
        });
      }
    }

    const totalCap = rehabRows.reduce((s, r) => s + Number(r.kapasite || 0), 0);
    const totalDan = rehabRows.reduce((s, r) => s + Number(r.yillikDanisan || 0), 0);
    const totalUzm = rehabRows.reduce((s, r) => s + Number(r.uzmanKadro || 0), 0);
    const avgDoluluk =
      rehabRows.length > 0
        ? rehabRows.reduce((s, r) => s + Number(r.dolulukOrani || 0), 0) / rehabRows.length
        : 0;

    return {
      rows: rehabRows,
      kpis: [
        {
          label: 'Aktif REHAB Merkezi',
          value: rehabRows.length.toLocaleString('tr-TR'),
          sub: `${new Set(rehabRows.map((r) => r.ilAdi)).size} ilde yatılı rehabilitasyon`,
          tone: 'emerald',
        },
        {
          label: 'Toplam Yatak Kapasitesi',
          value: totalCap.toLocaleString('tr-TR'),
          sub: `Ortalama %${avgDoluluk.toFixed(1)} doluluk oranı`,
        },
        {
          label: 'Dönem Tedavi Edilen',
          value: totalDan.toLocaleString('tr-TR'),
          sub: `${periodOption.label} yatılı program kapsamı`,
        },
        {
          label: 'Multidisipliner Kadro',
          value: totalUzm.toLocaleString('tr-TR'),
          sub: 'Psikiyatrist, psikolog ve hemşire kadrosu',
        },
      ],
      groupChartTitle: 'REHAB Merkezleri Yatak Kapasitesi',
      groupBars: rehabRows.map((r) => ({
        label: String(r.name),
        value: Number(r.kapasite || 0),
        sub: `${r.ilAdi} · %${r.dolulukOrani} doluluk`,
      })),
      topChartTitle: 'Tedavi Hacmine Göre REHAB Merkezleri',
      topMetricKey: 'yillikDanisan',
      topLabelKey: 'name',
      secondarySectionTitle: 'REHAB Rehabilitasyon Program Göstergeleri',
      secondaryHighlights: [
        { label: 'Program Tamamlama Oranı', value: `%${rnd(84, 'tamam', 72)}`, detail: 'Yatılı 6 aylık protokol', pct: 84, barBg: 'bg-orange-500' },
        { label: '1 Yıllık Temiz Kalma', value: `%${rnd(76, 'temiz', 64)}`, detail: 'Taburcu sonrası YEDAM takibi', pct: 76, barBg: 'bg-emerald-600' },
        { label: 'Aile Katılım Oranı', value: `%${rnd(91, 'aile', 80)}`, detail: 'Düzenli aile terapi seansları', pct: 91, barBg: 'bg-teal-600' },
        { label: 'Mesleki Uyum Atölyesi', value: `${rndPeriod(42, 'meslek', 4)} Program`, detail: 'Sosyal entegrasyon modülü', pct: 78, barBg: 'bg-indigo-600' },
      ],
    };
  }

  // =========================================================================
  // 3. GENÇLİK MERKEZLERİ
  // =========================================================================
  if (scope === 'genclik') {
    const genclikRows: GenericReportRow[] = [];
    for (const prov of filteredProvinces) {
      if (prov.genclikler && prov.genclikler.length > 0) {
        prov.genclikler.forEach((g, idx) => {
          const gonullu = rnd(g.gonulluSayisi, `${prov.id}_gm_${idx}`, 120);
          const atolye = rnd(14 + (prov.plate % 9), `${prov.id}_at_${idx}`, 6);
          const ziyaretci = rndPeriod(Math.round(gonullu * 3.4), `${prov.id}_zy_${idx}`, 80);
          genclikRows.push({
            id: `genclik_${prov.id}_${idx}`,
            rowType: 'province',
            provinceRef: prov,
            plate: prov.plate,
            name: g.name,
            ilAdi: prov.name,
            region: prov.region,
            gonulluSayisi: gonullu,
            atolyeSayisi: atolye,
            aylikZiyaretci: ziyaretci,
            durum: 'Aktif · 7 Gün Açık',
          });
        });
      }
    }

    const totalUye = genclikRows.reduce((s, r) => s + Number(r.gonulluSayisi || 0), 0);
    const totalAtolye = genclikRows.reduce((s, r) => s + Number(r.atolyeSayisi || 0), 0);
    const totalZiy = genclikRows.reduce((s, r) => s + Number(r.aylikZiyaretci || 0), 0);

    return {
      rows: genclikRows,
      kpis: [
        {
          label: 'Gençlik Merkezi',
          value: genclikRows.length.toLocaleString('tr-TR'),
          sub: `${new Set(genclikRows.map((r) => r.ilAdi)).size} ilde aktif tesis`,
          tone: 'emerald',
        },
        {
          label: 'Aktif Genç Üye',
          value: totalUye.toLocaleString('tr-TR'),
          sub: 'Düzenli atölye ve kulüp katılımcısı',
        },
        {
          label: 'Dönem Ziyaretçi Hacmi',
          value: totalZiy.toLocaleString('tr-TR'),
          sub: `${periodOption.label} toplam merkez girişi`,
        },
        {
          label: 'Aktif Atölye & Kulüp',
          value: totalAtolye.toLocaleString('tr-TR'),
          sub: 'Sanat, spor, teknoloji ve liderlik',
        },
      ],
      groupChartTitle: 'Gençlik Merkezleri Üye Dağılımı',
      groupBars: genclikRows
        .map((r) => ({
          label: String(r.name),
          value: Number(r.gonulluSayisi || 0),
          sub: `${r.ilAdi} · ${r.atolyeSayisi} atölye`,
        }))
        .sort((a, b) => b.value - a.value),
      topChartTitle: 'Dönem Ziyaretçisine Göre Gençlik Merkezleri',
      topMetricKey: 'aylikZiyaretci',
      topLabelKey: 'name',
      secondarySectionTitle: 'Gençlik Merkezi Faaliyet Alanları',
      secondaryHighlights: [
        { label: 'Kültür, Sanat & Müzik', value: `%${rnd(32, 'sanat', 24)}`, detail: 'En yüksek genç katılımı', pct: 32, barBg: 'bg-indigo-600' },
        { label: 'Spor & Doğa Aktiviteleri', value: `%${rnd(28, 'spor', 20)}`, detail: 'Okçuluk, masa tenisi, trekking', pct: 28, barBg: 'bg-emerald-600' },
        { label: 'Teknoloji & Tasarım', value: `%${rnd(24, 'tek', 18)}`, detail: 'Dijital detoks & kodlama', pct: 24, barBg: 'bg-cyan-600' },
        { label: 'Liderlik & Akran Eğitimi', value: `%${rnd(16, 'lid', 12)}`, detail: 'Genç Yeşilay gönüllü gelişimi', pct: 16, barBg: 'bg-amber-500' },
      ],
    };
  }

  // =========================================================================
  // 4. KAMP MERKEZLERİ
  // =========================================================================
  if (scope === 'kamp') {
    const campRows: GenericReportRow[] = [];
    CAMP_CENTERS.forEach((camp) => {
      const provRef = provinces.find((p) => p.id === camp.provinceId);
      camp.donemler.forEach((donem, idx) => {
        campRows.push({
          id: `${camp.id}_${idx}`,
          rowType: provRef ? 'province' : 'gm',
          provinceRef: provRef,
          plate: camp.plate,
          name: `${camp.name} · ${donem.ad}`,
          ilAdi: `${camp.city} (${camp.district.split('/')[0].trim()})`,
          tarih: donem.tarih,
          kontenjan: rnd(donem.kontenjan, `${camp.id}_k_${idx}`, 90),
          yatakKapasite: camp.capacity,
          cadirKapasite: camp.tentCapacity || 0,
          durum: donem.durum,
        });
      });
    });

    const totalKontenjan = campRows.reduce((s, r) => s + Number(r.kontenjan || 0), 0);
    const totalYatak = CAMP_CENTERS.reduce((s, c) => s + c.capacity, 0);
    const totalCadir = CAMP_CENTERS.reduce((s, c) => s + (c.tentCapacity || 0), 0);

    return {
      rows: campRows,
      kpis: [
        {
          label: 'Aktif Kamp Merkezi',
          value: CAMP_CENTERS.length.toLocaleString('tr-TR'),
          sub: 'Düzce Yaylagöl & Osmaniye Aslantaş',
          tone: 'emerald',
        },
        {
          label: 'Bungalov',
          value: (totalYatak + totalCadir).toLocaleString('tr-TR'),
          sub: `${totalYatak} yatak · ${totalCadir} bungalov kapasitesi`,
        },
        {
          label: 'Planlı Kamp Dönemi',
          value: campRows.length.toLocaleString('tr-TR'),
          sub: '2026 bahar, yaz ve güz takvimi',
        },
        {
          label: 'Toplam Dönem Kontenjanı',
          value: totalKontenjan.toLocaleString('tr-TR'),
          sub: 'Ulusal ve uluslararası gençlik katılımı',
        },
      ],
      groupChartTitle: 'Kamp Merkezleri Toplam Kapasite (Yatak + Bungalov)',
      groupBars: CAMP_CENTERS.map((c) => ({
        label: c.fullName,
        value: c.capacity + (c.tentCapacity || 0),
        sub: `${c.city} · ${c.donemler.length} dönem`,
      })),
      topChartTitle: 'Kontenjana Göre 2026 Kamp Dönemleri',
      topMetricKey: 'kontenjan',
      topLabelKey: 'name',
      secondarySectionTitle: 'Kamp Tesisleri Altyapı Özeti',
      secondaryHighlights: CAMP_CENTERS.map((c) => ({
        label: c.name,
        value: `${c.capacity + (c.tentCapacity || 0)} Kişi`,
        detail: `${c.city} · ${c.totalArea.split('(')[0].trim()} · ${c.status}`,
        pct: Math.round(((c.capacity + (c.tentCapacity || 0)) / (totalYatak + totalCadir)) * 100),
        barBg: 'bg-teal-600',
      })),
    };
  }

  // =========================================================================
  // 5. İNSAN KIYMETLERİ
  // =========================================================================
  if (scope === 'insan_kiymetleri') {
    const ikRows: GenericReportRow[] = FIRMA_DAGILIMI.map((seg, idx) => {
      const kadro = rnd(seg.value, `kadro_${idx}`, 25);
      const isMain = idx < 2;
      return {
        id: `ik_${idx}`,
        rowType: 'gm',
        kurum: seg.label,
        birimTuru: isMain ? 'Ana Kurum (Vakıf / Cemiyet)' : 'İştirak Şirketi (A.Ş.)',
        kadroSayisi: kadro,
        kadinOrani: Number((52 + ((idx * 7) % 14) + (randomSeed % 5) * 0.4).toFixed(1)),
        lisansUstuOrani: Number((74 + ((idx * 5) % 18)).toFixed(1)),
        egitimSaati: rndPeriod(Math.round(kadro * 18), `egt_${idx}`, 120),
        dolulukOrani: Math.min(99, rnd(93 + (idx % 5), `dol_${idx}`, 84)),
      };
    });

    const totalKadro = ikRows.reduce((s, r) => s + Number(r.kadroSayisi || 0), 0);
    const totalEgitim = ikRows.reduce((s, r) => s + Number(r.egitimSaati || 0), 0);
    const kadinVal = rnd(CINSIYET_DAGILIMI[0].value, 'kadin', 200);
    const erkekVal = rnd(CINSIYET_DAGILIMI[1].value, 'erkek', 200);
    const kadinPct = ((kadinVal / Math.max(1, kadinVal + erkekVal)) * 100).toFixed(1);

    return {
      rows: ikRows,
      kpis: [
        {
          label: 'Toplam Personel Kadrosu',
          value: totalKadro.toLocaleString('tr-TR'),
          sub: '5 kurumsal tüzel kişilik toplamı',
          tone: 'emerald',
        },
        {
          label: 'Kadın Çalışan Oranı',
          value: `%${kadinPct}`,
          sub: `${kadinVal.toLocaleString('tr-TR')} kadın · ${erkekVal.toLocaleString('tr-TR')} erkek`,
        },
        {
          label: 'Dönem Eğitim Saati',
          value: totalEgitim.toLocaleString('tr-TR'),
          sub: `${periodOption.label} · Kişi başı ${(totalEgitim / Math.max(1, totalKadro)).toFixed(1)} saat`,
        },
        {
          label: 'Kadro Doluluk Ort.',
          value: `%${(
            ikRows.reduce((s, r) => s + Number(r.dolulukOrani || 0), 0) / ikRows.length
          ).toFixed(1)}`,
          sub: 'İnsan Kıymetleri aktif pozisyon oranı',
        },
      ],
      groupChartTitle: 'Kurumlara Göre Personel Dağılımı',
      groupBars: ikRows
        .map((r) => ({
          label: String(r.kurum),
          value: Number(r.kadroSayisi || 0),
          sub: `%${Math.round((Number(r.kadroSayisi || 0) / Math.max(1, totalKadro)) * 100)} pay`,
        }))
        .sort((a, b) => b.value - a.value),
      topChartTitle: 'Eğitim Saatine Göre Kurum Sıralaması',
      topMetricKey: 'egitimSaati',
      topLabelKey: 'kurum',
      secondarySectionTitle: 'Öğrenim Durumu Dağılımı',
      secondaryHighlights: OGRENIM_DURUMU.map((seg, idx) => {
        const val = rnd(seg.value, `edu_${idx}`, 10);
        return {
          label: seg.label,
          value: val.toLocaleString('tr-TR'),
          detail: 'Kayıtlı personel',
          pct: Math.round((val / Math.max(1, totalKadro)) * 100),
          barBg: 'bg-emerald-600',
        };
      }),
    };
  }

  // =========================================================================
  // 6. PAYDAŞ İLİŞKİLER VE PROJE YÖNETİMİ (Genel Özet + 3 Alt Rapor)
  // =========================================================================
  if (scope === 'paydas_iliskiler') {
    if (subReport === 'paydaslar_raporu') {
      const rawPartners = [
        { kod: 'PRT-THY', kurum: 'Türk Hava Yolları', kategori: 'Havacılık & Ulaşım', seviye: 'Stratejik Ortak', yil: 2019, etki: '2.5 Milyon Yolcu', ilerleme: 94, durum: 'Aktif' },
        { kod: 'PRT-TT', kurum: 'Türk Telekom (115 YEDAM)', kategori: 'Telekomünikasyon', seviye: 'Stratejik Ortak', yil: 2021, etki: '850 Bin Genç', ilerleme: 91, durum: 'Aktif' },
        { kod: 'PRT-ZR', kurum: 'Ziraat Bankası', kategori: 'Bankacılık & Finans', seviye: 'Stratejik Ortak', yil: 2020, etki: '14.000 Sporcu', ilerleme: 89, durum: 'Aktif' },
        { kod: 'PRT-LCW', kurum: 'LC Waikiki', kategori: 'Perakende & Tekstil', seviye: 'Kurumsal Destekçi', yil: 2022, etki: '12.000 Çalışan', ilerleme: 87, durum: 'Aktif' },
        { kod: 'PRT-IST', kurum: 'İstanbul Üniversitesi', kategori: 'Akademi & Sağlık', seviye: 'Stratejik Ortak', yil: 2017, etki: '45 Bilimsel Yayın', ilerleme: 96, durum: 'Aktif' },
        { kod: 'PRT-TRT', kurum: 'TRT Çocuk & Gençlik', kategori: 'Medya & Yayıncılık', seviye: 'Proje Bazlı', yil: 2023, etki: '4.2 Milyon İzlenme', ilerleme: 92, durum: 'Aktif' },
        { kod: 'PRT-BIST', kurum: 'Borsa İstanbul Grubu', kategori: 'Finans & Sürdürülebilirlik', seviye: 'Kurumsal Destekçi', yil: 2023, etki: '3.400 Çalışan & Eğitim', ilerleme: 85, durum: 'Aktif' },
        { kod: 'PRT-ASL', kurum: 'ASELSAN Teknoloji İşbirliği', kategori: 'Savunma & Teknoloji', seviye: 'Kurumsal Destekçi', yil: 2024, etki: 'Yeşilay Dostu İş Yeri', ilerleme: 83, durum: 'Aktif' },
      ];

      const rows: GenericReportRow[] = rawPartners.map((p) => ({
        id: p.kod,
        rowType: 'gm',
        kod: p.kod,
        kurum: p.kurum,
        kategori: p.kategori,
        seviye: p.seviye,
        baslangicYili: p.yil,
        kaynak: p.etki,
        ilerleme: Math.min(100, rnd(p.ilerleme, `pay_${p.kod}`, 72)),
        durum: p.durum,
      }));

      const avgUyum = rows.reduce((s, r) => s + Number(r.ilerleme || 0), 0) / rows.length;
      const seviyeler = ['Stratejik Ortak', 'Kurumsal Destekçi', 'Proje Bazlı'];

      return {
        rows,
        kpis: [
          {
            label: 'Stratejik & Kurumsal Paydaş',
            value: rnd(68, 'pay_tot', 52).toLocaleString('tr-TR'),
            sub: `${rows.length} ana paydaş rapora dahil`,
            tone: 'emerald',
          },
          {
            label: 'Yeşilay Dostu İş Yeri',
            value: `${rnd(42, 'pay_ydiy', 30)} Şirket`,
            sub: 'Dumansız & sağlıklı çalışma sertifikası',
          },
          {
            label: 'Yıllık Fon & Ayni Destek',
            value: `${rnd(54, 'pay_fon', 38)},2 M ₺`,
            sub: `${periodOption.label} toplam paydaş katkısı`,
          },
          {
            label: 'Ortalama Hedef Uyumu',
            value: `%${avgUyum.toFixed(1)}`,
            sub: 'Ortak kampanya & SLA başarısı',
          },
        ],
        groupChartTitle: 'Ortaklık Seviyesine Göre Ortalama Hedef Uyumu (%)',
        groupBars: seviyeler.map((sev) => {
          const list = rows.filter((r) => r.seviye === sev);
          const avg = list.length
            ? Math.round(list.reduce((s, r) => s + Number(r.ilerleme || 0), 0) / list.length)
            : 0;
          return {
            label: sev,
            value: avg,
            sub: `${list.length} ana kurum`,
          };
        }),
        topChartTitle: 'Hedef Uyumuna Göre Stratejik Paydaşlar',
        topMetricKey: 'ilerleme',
        topLabelKey: 'kurum',
        secondarySectionTitle: 'Paydaş Sektör & Katkı Kırılımı',
        secondaryHighlights: [
          { label: 'Stratejik Ortaklar', value: `${rows.filter((r) => r.seviye === 'Stratejik Ortak').length} Kurum`, detail: 'THY, Türk Telekom, Ziraat, İÜ', pct: 50, barBg: 'bg-emerald-600' },
          { label: 'Kurumsal Destekçiler', value: `${rows.filter((r) => r.seviye === 'Kurumsal Destekçi').length} Kurum`, detail: 'LCW, Borsa İstanbul, ASELSAN', pct: 37, barBg: 'bg-sky-600' },
          { label: 'Medya & Kampanya', value: '4.2M+ Erişim', detail: 'TRT Çocuk & kamu spotları', pct: 92, barBg: 'bg-violet-600' },
          { label: 'Çalışan Sağlık Programı', value: `${rnd(18500, 'pay_cal', 12000).toLocaleString('tr-TR')}`, detail: 'Kurumsal farkındalık erişimi', pct: 84, barBg: 'bg-amber-500' },
        ],
      };
    }

    if (subReport === 'protokoller_raporu') {
      const coordinators = [
        'Stratejik Planlama Birimi',
        'Klinik Hizmetler Koordinatörlüğü',
        'Gençlik & Spor Koordinatörlüğü',
        'Eğitim & Farkındalık Birimi',
        'Yerel Yönetimler Masası',
        'Uluslararası İlişkiler Birimi',
      ];
      const rows: GenericReportRow[] = PROTOCOLS_LIST.map((p, idx) => ({
        id: p.id,
        rowType: 'gm',
        kod: p.protokolNo,
        kurum: p.kurumAdi,
        kategori: p.kategori,
        koordinator: coordinators[idx % coordinators.length],
        kaynak: `${p.baslangicTarihi} – ${p.bitisTarihi}`,
        ilerleme: p.durum === 'Aktif' ? rnd(88 - idx * 3, `prt_${idx}`, 60) : rnd(52, `prt_${idx}`, 32),
        durum: p.durum,
      }));

      const activeCount = rows.filter((r) => r.durum === 'Aktif').length;
      const avgProg = rows.reduce((s, r) => s + Number(r.ilerleme || 0), 0) / Math.max(1, rows.length);
      const cats = Array.from(new Set(rows.map((r) => String(r.kategori))));

      return {
        rows,
        kpis: [
          {
            label: 'Toplam Kamu Protokolü',
            value: rows.length.toLocaleString('tr-TR'),
            sub: `${activeCount} aktif · ${rows.length - activeCount} yenileme/taslak`,
            tone: 'emerald',
          },
          {
            label: 'Ortalama Yürütme İlerlemesi',
            value: `%${avgProg.toFixed(1)}`,
            sub: `${periodOption.label} dönem gerçekleşmesi`,
          },
          {
            label: 'Kapsanan Bakanlık & Kurum',
            value: `${rows.length} Kurum`,
            sub: 'MEB, Sağlık, GSB, Diyanet ve yerel yönetimler',
          },
          {
            label: 'Ortak Saha Faaliyeti',
            value: rndPeriod(1420, 'prt_faal', 180).toLocaleString('tr-TR'),
            sub: 'Protokol bazlı yıllık etkinlik hacmi',
          },
        ],
        groupChartTitle: 'Protokol Kategorilerine Göre Ortalama İlerleme (%)',
        groupBars: cats.map((cat) => {
          const list = rows.filter((r) => r.kategori === cat);
          const avg = Math.round(list.reduce((s, r) => s + Number(r.ilerleme || 0), 0) / list.length);
          return {
            label: cat,
            value: avg,
            sub: `${list.length} protokol`,
          };
        }),
        topChartTitle: 'Gerçekleşme Oranına Göre Kamu Protokolleri',
        topMetricKey: 'ilerleme',
        topLabelKey: 'kurum',
        secondarySectionTitle: 'Protokol Durum Özeti',
        secondaryHighlights: [
          { label: 'Aktif Yürürlükte', value: `${activeCount} Protokol`, detail: 'Kesintisiz saha işbirliği', pct: Math.round((activeCount / Math.max(1, rows.length)) * 100), barBg: 'bg-emerald-600' },
          { label: 'Yenileme / Süre Uzatımı', value: `${Math.max(1, rows.length - activeCount)} Protokol`, detail: 'Hukuk ve protokol incelemesinde', pct: 28, barBg: 'bg-amber-500' },
          { label: '81 İl Kapsamlı', value: `%${rnd(84, 'prt_81', 70)}`, detail: 'Taşra teşkilatı eşgüdümlü', pct: 84, barBg: 'bg-sky-600' },
        ],
      };
    }

    if (subReport === 'hibe_fon_raporu') {
      const rawGrants = [
        { kod: 'EU-ERASMUS-2024-YTH', kurum: 'Youth Against Addiction: Digital Wellness', kategori: 'AB Erasmus+ Gençlik', butce: '420.000 €', pay: '185.000 €', ilerleme: 72, durum: 'Yürütmede' },
        { kod: 'TUBITAK-1001-2025', kurum: 'Davranışsal Bağımlılıklar & AI Tahmin Modelleri', kategori: 'TÜBİTAK 1001 Ar-Ge', butce: '3.850.000 ₺', pay: '3.850.000 ₺', ilerleme: 45, durum: 'Yürütmede' },
        { kod: 'ISTKA-2025-SOSYAL', kurum: 'YEDAM Mesleki Rehabilitasyon Atölyeleri', kategori: 'İstanbul Kalkınma Ajansı', butce: '8.400.000 ₺', pay: '6.720.000 ₺', ilerleme: 95, durum: 'Raporlamada' },
        { kod: 'WHO-EURO-2025-PREV', kurum: 'Ulusal Tütün Kontrolü & Yeni Nesil Nikotin İnisiyatifi', kategori: 'WHO Avrupa Bölge Ofisi', butce: '280.000 $', pay: '280.000 $', ilerleme: 60, durum: 'Yürütmede' },
        { kod: 'HORIZON-HLTH-2026', kurum: 'Predictive Analytics for Adolescent Mental Health', kategori: 'Horizon Europe Sağlık', butce: '1.250.000 €', pay: '340.000 €', ilerleme: 20, durum: 'Başvuru/Değerlendirme' },
      ];

      const rows: GenericReportRow[] = rawGrants.map((g) => ({
        id: g.kod,
        rowType: 'gm',
        kod: g.kod,
        kurum: g.kurum,
        kategori: g.kategori,
        kaynak: g.butce,
        yesilayPayi: g.pay,
        ilerleme: Math.min(100, rnd(g.ilerleme, `gnt_${g.kod}`, 15)),
        durum: g.durum,
      }));

      const avgProg = rows.reduce((s, r) => s + Number(r.ilerleme || 0), 0) / rows.length;

      return {
        rows,
        kpis: [
          {
            label: 'Toplam Hibe Fon Hacmi',
            value: `${rnd(64, 'gnt_tot', 48)},8 M ₺`,
            sub: `${rows.length} ana konsorsiyum projesi`,
            tone: 'emerald',
          },
          {
            label: 'Uluslararası Fon Payı',
            value: `%${rnd(58, 'gnt_intl', 46)}`,
            sub: 'AB Erasmus+, Horizon & WHO',
          },
          {
            label: 'Ortalama Fon İlerlemesi',
            value: `%${avgProg.toFixed(1)}`,
            sub: `${periodOption.label} hibe raporlama durumu`,
          },
          {
            label: 'Aktif Başvuru Portföyü',
            value: `${rnd(5, 'gnt_app', 3)} Proje`,
            sub: 'Değerlendirme ve sözleşme aşamasında',
          },
        ],
        groupChartTitle: 'Fon Projelerine Göre İlerleme Oranı (%)',
        groupBars: rows.map((r) => ({
          label: String(r.kategori),
          value: Number(r.ilerleme || 0),
          sub: `${r.yesilayPayi} · ${r.durum}`,
        })),
        topChartTitle: 'Tamamlanma Oranına Göre Hibe & Fon Projeleri',
        topMetricKey: 'ilerleme',
        topLabelKey: 'kurum',
        secondarySectionTitle: 'Fon Kaynağı & Aşama Özeti',
        secondaryHighlights: [
          { label: 'Yürütmede Olanlar', value: `${rows.filter((r) => r.durum === 'Yürütmede').length} Proje`, detail: 'Erasmus+, TÜBİTAK, WHO', pct: 60, barBg: 'bg-emerald-600' },
          { label: 'Raporlama Aşaması', value: `${rows.filter((r) => r.durum === 'Raporlamada').length} Proje`, detail: 'İSTKA kapanış denetimi', pct: 95, barBg: 'bg-sky-600' },
          { label: 'Başvuru / Değerlendirme', value: `${rows.filter((r) => r.durum === 'Başvuru/Değerlendirme').length} Proje`, detail: 'Horizon Europe 2026 çağrısı', pct: 20, barBg: 'bg-amber-500' },
        ],
      };
    }

    // Default: paydas_iliskiler 'tumu'
    const partnerRows: GenericReportRow[] = [
      ...PROTOCOLS_LIST.map((p, idx) => ({
        id: p.id,
        rowType: 'gm' as const,
        kod: p.protokolNo,
        kurum: p.kurumAdi,
        kategori: `Protokol · ${p.kategori}`,
        kaynak: `${p.baslangicTarihi} – ${p.bitisTarihi}`,
        ilerleme: p.durum === 'Aktif' ? rnd(86 - idx * 4, `pr_${idx}`, 55) : rnd(48, `pr_${idx}`, 30),
        durum: p.durum,
      })),
      {
        id: 'PRT-THY',
        rowType: 'gm',
        kod: 'ORT-THY-2019',
        kurum: 'Türk Hava Yolları',
        kategori: 'Stratejik Ortak · Havacılık',
        kaynak: '2.5 Milyon Yolcu Erişimi',
        ilerleme: rnd(94, 'thy', 75),
        durum: 'Aktif',
      },
      {
        id: 'PRT-TT',
        rowType: 'gm',
        kod: 'ORT-TT-2021',
        kurum: 'Türk Telekom (115 YEDAM)',
        kategori: 'Stratejik Ortak · Telekom',
        kaynak: '850 Bin Genç Erişimi',
        ilerleme: rnd(91, 'tt', 75),
        durum: 'Aktif',
      },
      {
        id: 'PRT-ZR',
        rowType: 'gm',
        kod: 'ORT-ZR-2020',
        kurum: 'Ziraat Bankası',
        kategori: 'Stratejik Ortak · Finans',
        kaynak: '14.000 Sporcu Desteği',
        ilerleme: rnd(89, 'zr', 70),
        durum: 'Aktif',
      },
      {
        id: 'GNT-01',
        rowType: 'gm',
        kod: 'EU-ERASMUS-2024',
        kurum: 'AB Erasmus+ Youth Against Addiction',
        kategori: 'Uluslararası Hibe Fonu',
        kaynak: '420.000 € (185.000 € Yeşilay)',
        ilerleme: rnd(72, 'eu', 50),
        durum: 'Yürütmede',
      },
      {
        id: 'GNT-02',
        rowType: 'gm',
        kod: 'TUBITAK-1001',
        kurum: 'TÜBİTAK 1001 Davranışsal Bağımlılık AI',
        kategori: 'Ulusal Ar-Ge Hibesi',
        kaynak: '3.850.000 ₺',
        ilerleme: rnd(48, 'tub', 30),
        durum: 'Yürütmede',
      },
      {
        id: 'GNT-03',
        rowType: 'gm',
        kod: 'ISTKA-2025',
        kurum: 'İSTKA YEDAM Mesleki Rehabilitasyon',
        kategori: 'Kalkınma Ajansı Fonu',
        kaynak: '8.400.000 ₺',
        ilerleme: rnd(95, 'istka', 80),
        durum: 'Raporlamada',
      },
      {
        id: 'GNT-04',
        rowType: 'gm',
        kod: 'WHO-EURO-2025',
        kurum: 'WHO Avrupa Tütün Kontrolü İnisiyatifi',
        kategori: 'Uluslararası Hibe Fonu',
        kaynak: '280.000 $',
        ilerleme: rnd(62, 'who', 40),
        durum: 'Yürütmede',
      },
    ];

    const avgProgress = Math.round(
      partnerRows.reduce((s, r) => s + Number(r.ilerleme || 0), 0) / partnerRows.length
    );

    return {
      rows: partnerRows,
      kpis: [
        {
          label: 'Toplam Paydaş & Proje',
          value: partnerRows.length.toLocaleString('tr-TR'),
          sub: `${PROTOCOLS_LIST.length} protokol · 3 ortaklık · 4 fon projesi`,
          tone: 'emerald',
        },
        {
          label: 'Ortalama İlerleme',
          value: `%${avgProgress}`,
          sub: 'Yürürlükteki tüm protokol ve hibeler',
        },
        {
          label: 'Ulusal & AB Hibe Hacmi',
          value: `${rnd(46, 'fon', 32)} M ₺`,
          sub: 'Erasmus+, TÜBİTAK, İSTKA, WHO eşdeğeri',
        },
        {
          label: 'Kurumsal Erişim Etkisi',
          value: `${rnd(7, 'etki', 4)},6 M+`,
          sub: 'Kamu ve özel sektör ortak kampanyaları',
        },
      ],
      groupChartTitle: 'Paydaş & Proje Türüne Göre Ortalama İlerleme (%)',
      groupBars: [
        { label: 'Stratejik Kurumsal Ortaklıklar', value: rnd(91, 'g_ort', 75), sub: 'THY, Türk Telekom, Ziraat' },
        { label: 'Kamu Protokolleri', value: rnd(84, 'g_prt', 70), sub: `${PROTOCOLS_LIST.length} bakanlık & belediye` },
        { label: 'Ulusal Hibe & Kalkınma Fonları', value: rnd(72, 'g_ul', 55), sub: 'TÜBİTAK & İSTKA' },
        { label: 'Uluslararası Fon Projeleri', value: rnd(67, 'g_ab', 50), sub: 'AB Erasmus+ & WHO' },
      ],
      topChartTitle: 'İlerleme Oranına Göre Paydaş & Fon Projeleri',
      topMetricKey: 'ilerleme',
      topLabelKey: 'kurum',
      secondarySectionTitle: 'Paydaş Portföy Dağılımı',
      secondaryHighlights: [
        { label: 'Kamu Protokolleri', value: `${PROTOCOLS_LIST.length} Protokol`, detail: 'MEB, Sağlık, GSB, Diyanet, İBB', pct: 42, barBg: 'bg-emerald-600' },
        { label: 'Stratejik Ortaklıklar', value: `${rnd(6, 'str', 4)} Kurum`, detail: 'Havacılık, telekom, finans, medya', pct: 30, barBg: 'bg-sky-600' },
        { label: 'Uluslararası Hibeler', value: `${rnd(3, 'uhb', 2)} Program`, detail: 'Erasmus+, WHO, Horizon Europe', pct: 18, barBg: 'bg-violet-600' },
        { label: 'Ulusal Ar-Ge & Fon', value: `${rnd(2, 'nar', 2)} Program`, detail: 'TÜBİTAK 1001 & İSTKA', pct: 10, barBg: 'bg-amber-500' },
      ],
    };
  }

  // =========================================================================
  // 7. YEŞİLAY AKADEMİ
  // =========================================================================
  if (scope === 'yesilay_akademi') {
    if (subReport === 'egitim_teknolojileri_konsolide') {
      const etConsolidatedRows: GenericReportRow[] = [
        // 01 Kullanıcı ve Erişim - LMS
        {
          id: 'et_01_01',
          rowType: 'gm',
          kod: 'ET-01.01',
          bolumKodu: '01',
          altBaslik: '01 Kullanıcı ve Erişim - LMS',
          gosterge: 'Toplam kayıtlı kullanıcı',
          birim: 'Kişi',
          deger: rndPeriod(142481, 'et01_toplam_kayitli', 100000).toLocaleString('tr-TR'),
          sayi: rndPeriod(142481, 'et01_toplam_kayitli', 100000),
          aciklama: 'Yeşilay Akademi sistemine kayıtlı toplam kullanıcı hesabı',
        },
        {
          id: 'et_01_02',
          rowType: 'gm',
          kod: 'ET-01.02',
          bolumKodu: '01',
          altBaslik: '01 Kullanıcı ve Erişim - LMS',
          gosterge: 'Aktif kullanıcı',
          birim: 'Tekil kişi',
          deger: rndPeriod(104859, 'et01_aktif_kullanici', 70000).toLocaleString('tr-TR'),
          sayi: rndPeriod(104859, 'et01_aktif_kullanici', 70000),
          aciklama: 'Kayıtlı kullanıcıların %73,6’sını oluşturan aktif tekil kişi sayısı',
        },
        {
          id: 'et_01_03',
          rowType: 'gm',
          kod: 'ET-01.03',
          bolumKodu: '01',
          altBaslik: '01 Kullanıcı ve Erişim - LMS',
          gosterge: '2026 kayıt olan kullanıcı',
          birim: 'Kişi',
          deger: rndPeriod(29286, 'et01_kayit_2026', 15000).toLocaleString('tr-TR'),
          sayi: rndPeriod(29286, 'et01_kayit_2026', 15000),
          aciklama: '2026 yılı içerisinde sisteme yeni kaydı oluşturulan kullanıcılar',
        },
        {
          id: 'et_01_04',
          rowType: 'gm',
          kod: 'ET-01.04',
          bolumKodu: '01',
          altBaslik: '01 Kullanıcı ve Erişim - LMS',
          gosterge: 'İlk kez giriş yapan kullanıcı',
          birim: 'Kişi',
          deger: rndPeriod(18356, 'et01_ilk_kez_giris', 10000).toLocaleString('tr-TR'),
          sayi: rndPeriod(18356, 'et01_ilk_kez_giris', 10000),
          aciklama: 'İlk oturum aktivasyonunu tamamlayarak platforma giriş yapan kullanıcılar',
        },
        {
          id: 'et_01_05',
          rowType: 'gm',
          kod: 'ET-01.05',
          bolumKodu: '01',
          altBaslik: '01 Kullanıcı ve Erişim - LMS',
          gosterge: 'Toplam sistem giriş sayısı',
          birim: 'Adet',
          deger: rndPeriod(127992, 'et01_toplam_giris', 80000).toLocaleString('tr-TR'),
          sayi: rndPeriod(127992, 'et01_toplam_giris', 80000),
          aciklama: 'Mobil ve PC kanalları üzerinden gerçekleşen toplam oturum açma adedi',
        },
        {
          id: 'et_01_06',
          rowType: 'gm',
          kod: 'ET-01.06',
          bolumKodu: '01',
          altBaslik: '01 Kullanıcı ve Erişim - LMS',
          gosterge: 'Ortalama giriş sayısı',
          birim: 'Adet/kişi',
          deger: '6,15',
          sayi: 6.15,
          aciklama: 'Kullanıcı başına düşen ortalama sistem giriş sıklığı',
        },
        {
          id: 'et_01_07',
          rowType: 'gm',
          kod: 'ET-01.07',
          bolumKodu: '01',
          altBaslik: '01 Kullanıcı ve Erişim - LMS',
          gosterge: 'Giriş yapmayan kayıtlı kullanıcı (2026 yılı)',
          birim: 'Kişi',
          deger: rndPeriod(86515, 'et01_giris_yapmayan', 50000).toLocaleString('tr-TR'),
          sayi: rndPeriod(86515, 'et01_giris_yapmayan', 50000),
          aciklama: '2026 döneminde henüz oturum açmamış kayıtlı hesap sayısı',
        },
        {
          id: 'et_01_08',
          rowType: 'gm',
          kod: 'ET-01.08',
          bolumKodu: '01',
          altBaslik: '01 Kullanıcı ve Erişim - LMS',
          gosterge: 'Son 30 gün aktif kullanıcı',
          birim: 'Kişi',
          deger: rndPeriod(11878, 'et01_son_30_aktif', 6000).toLocaleString('tr-TR'),
          sayi: rndPeriod(11878, 'et01_son_30_aktif', 6000),
          aciklama: 'Son 30 günde eğitim ve portal erişimi sağlayan tekil kullanıcı',
        },
        {
          id: 'et_01_09',
          rowType: 'gm',
          kod: 'ET-01.09',
          bolumKodu: '01',
          altBaslik: '01 Kullanıcı ve Erişim - LMS',
          gosterge: 'Son 30 gün aktif kullanıcı - Toplam Giriş Sayısı',
          birim: 'Adet',
          deger: rndPeriod(24310, 'et01_son_30_giris', 12000).toLocaleString('tr-TR'),
          sayi: rndPeriod(24310, 'et01_son_30_giris', 12000),
          aciklama: 'Son 30 gün içinde gerçekleşen toplam oturum açma hacmi',
        },

        // 02 Eğitim Atama ve Erişim - LMS
        {
          id: 'et_02_01',
          rowType: 'gm',
          kod: 'ET-02.01',
          bolumKodu: '02',
          altBaslik: '02 Eğitim Atama ve Erişim - LMS',
          gosterge: 'Toplam eğitim sayısı',
          birim: 'Adet',
          deger: rnd(2416, 'et02_toplam_egitim', 1800).toLocaleString('tr-TR'),
          sayi: rnd(2416, 'et02_toplam_egitim', 1800),
          aciklama: 'LMS kataloğunda yer alan toplam eğitim adedi',
        },
        {
          id: 'et_02_02',
          rowType: 'gm',
          kod: 'ET-02.02',
          bolumKodu: '02',
          altBaslik: '02 Eğitim Atama ve Erişim - LMS',
          gosterge: 'Aktif eğitim sayısı',
          birim: 'Adet',
          deger: rnd(110, 'et02_aktif_egitim', 80).toLocaleString('tr-TR'),
          sayi: rnd(110, 'et02_aktif_egitim', 80),
          aciklama: 'Halihazırda atama ve erişime açık aktif eğitim sayısı',
        },
        {
          id: 'et_02_03',
          rowType: 'gm',
          kod: 'ET-02.03',
          bolumKodu: '02',
          altBaslik: '02 Eğitim Atama ve Erişim - LMS',
          gosterge: 'Yeni yayınlanan eğitim',
          birim: 'Adet',
          deger: rndPeriod(39, 'et02_yeni_yayinlanan', 20).toLocaleString('tr-TR'),
          sayi: rndPeriod(39, 'et02_yeni_yayinlanan', 20),
          aciklama: 'Dönem içerisinde yayına alınan yeni eğitim adedi',
        },
        {
          id: 'et_02_04',
          rowType: 'gm',
          kod: 'ET-02.04',
          bolumKodu: '02',
          altBaslik: '02 Eğitim Atama ve Erişim - LMS',
          gosterge: 'Eğitim atanan tekil kullanıcı',
          birim: 'Kişi',
          deger: rndPeriod(94620, 'et02_atanan_tekil', 60000).toLocaleString('tr-TR'),
          sayi: rndPeriod(94620, 'et02_atanan_tekil', 60000),
          aciklama: 'Kendisine en az bir eğitim ataması yapılan tekil kullanıcı sayısı',
        },
        {
          id: 'et_02_05',
          rowType: 'gm',
          kod: 'ET-02.05',
          bolumKodu: '02',
          altBaslik: '02 Eğitim Atama ve Erişim - LMS',
          gosterge: 'Toplam eğitim ataması',
          birim: 'Adet',
          deger: rndPeriod(735189, 'et02_toplam_atama', 450000).toLocaleString('tr-TR'),
          sayi: rndPeriod(735189, 'et02_toplam_atama', 450000),
          aciklama: 'Kullanıcılara gerçekleştirilen toplam eğitim atama adedi',
        },
        {
          id: 'et_02_06',
          rowType: 'gm',
          kod: 'ET-02.06',
          bolumKodu: '02',
          altBaslik: '02 Eğitim Atama ve Erişim - LMS',
          gosterge: 'Eğitime başlayan kullanıcı',
          birim: 'Kişi',
          deger: rndPeriod(62480, 'et02_baslayan', 40000).toLocaleString('tr-TR'),
          sayi: rndPeriod(62480, 'et02_baslayan', 40000),
          aciklama: 'Atanan eğitimine en az bir kez erişim sağlayıp başlayan kişi sayısı',
        },
        {
          id: 'et_02_07',
          rowType: 'gm',
          kod: 'ET-02.07',
          bolumKodu: '02',
          altBaslik: '02 Eğitim Atama ve Erişim - LMS',
          gosterge: 'Eğitime başlamayan kullanıcı',
          birim: 'Kişi',
          deger: rndPeriod(32140, 'et02_baslamayan', 18000).toLocaleString('tr-TR'),
          sayi: rndPeriod(32140, 'et02_baslamayan', 18000),
          aciklama: 'Eğitim ataması yapıldığı halde henüz başlamamış kişi sayısı',
        },
        {
          id: 'et_02_08',
          rowType: 'gm',
          kod: 'ET-02.08',
          bolumKodu: '02',
          altBaslik: '02 Eğitim Atama ve Erişim - LMS',
          gosterge: 'Eğitime başlama oranı',
          birim: '%',
          deger: '%66,0',
          sayi: 66.0,
          aciklama: 'Eğitime başlayan kullanıcıların eğitim atanan kullanıcılara oranı',
        },
        {
          id: 'et_02_09',
          rowType: 'gm',
          kod: 'ET-02.09',
          bolumKodu: '02',
          altBaslik: '02 Eğitim Atama ve Erişim - LMS',
          gosterge: 'Kullanıcı başına eğitim',
          birim: 'Adet',
          deger: '7',
          sayi: 7,
          aciklama: 'Kullanıcı başına düşen ortalama atanan eğitim adedi',
        },

        // 03 Tamamlama ve İlerleme - LMS
        {
          id: 'et_03_01',
          rowType: 'gm',
          kod: 'ET-03.01',
          bolumKodu: '03',
          altBaslik: '03 Tamamlama ve İlerleme - LMS',
          gosterge: 'Eğitim tamamlayan tekil kullanıcı',
          birim: 'Kişi',
          deger: rndPeriod(45315, 'et03_tamamlayan_tekil', 30000).toLocaleString('tr-TR'),
          sayi: rndPeriod(45315, 'et03_tamamlayan_tekil', 30000),
          aciklama: 'En az bir eğitimi başarıyla tamamlayan tekil kişi sayısı',
        },
        {
          id: 'et_03_02',
          rowType: 'gm',
          kod: 'ET-03.02',
          bolumKodu: '03',
          altBaslik: '03 Tamamlama ve İlerleme - LMS',
          gosterge: 'Toplam eğitim tamamlama',
          birim: 'Adet',
          deger: rndPeriod(547567, 'et03_toplam_tamamlama', 350000).toLocaleString('tr-TR'),
          sayi: rndPeriod(547567, 'et03_toplam_tamamlama', 350000),
          aciklama: 'Sistem genelinde gerçekleştirilen toplam eğitim tamamlama adedi',
        },
        {
          id: 'et_03_03',
          rowType: 'gm',
          kod: 'ET-03.03',
          bolumKodu: '03',
          altBaslik: '03 Tamamlama ve İlerleme - LMS',
          gosterge: 'Eğitim tamamlama oranı',
          birim: '%',
          deger: '%74,0',
          sayi: 74.0,
          aciklama: 'Atanan ve yürütülen eğitimlerde ulaşılan genel tamamlama yüzdesi',
        },
        {
          id: 'et_03_04',
          rowType: 'gm',
          kod: 'ET-03.04',
          bolumKodu: '03',
          altBaslik: '03 Tamamlama ve İlerleme - LMS',
          gosterge: 'Eğitimi devam eden kullanıcı',
          birim: 'Eğitim Bazında',
          deger: rndPeriod(187678, 'et03_devam_eden', 120000).toLocaleString('tr-TR'),
          sayi: rndPeriod(187678, 'et03_devam_eden', 120000),
          aciklama: 'Eğitim bazında süreci devam etmekte olan aktif kullanıcı kaydı',
        },
        {
          id: 'et_03_05',
          rowType: 'gm',
          kod: 'ET-03.05',
          bolumKodu: '03',
          altBaslik: '03 Tamamlama ve İlerleme - LMS',
          gosterge: 'Yarım bırakan kullanıcı',
          birim: 'Kişi',
          deger: rndPeriod(9420, 'et03_yarim_birakan', 5000).toLocaleString('tr-TR'),
          sayi: rndPeriod(9420, 'et03_yarim_birakan', 5000),
          aciklama: 'Eğitime başlayıp tamamlamadan bırakan tekil kullanıcı sayısı',
        },
        {
          id: 'et_03_06',
          rowType: 'gm',
          kod: 'ET-03.06',
          bolumKodu: '03',
          altBaslik: '03 Tamamlama ve İlerleme - LMS',
          gosterge: 'Ortalama ilerleme oranı',
          birim: '%',
          deger: '%58,4',
          sayi: 58.4,
          aciklama: 'Devam eden eğitimlerdeki ortalama modül ilerleme yüzdesi',
        },
        {
          id: 'et_03_07',
          rowType: 'gm',
          kod: 'ET-03.07',
          bolumKodu: '03',
          altBaslik: '03 Tamamlama ve İlerleme - LMS',
          gosterge: 'Ortalama tamamlama süresi',
          birim: 'Dakika',
          deger: '48',
          sayi: 48,
          aciklama: 'Bir eğitimin başlangıçtan bitişe kadar ortalama tamamlanma süresi',
        },
        {
          id: 'et_03_08',
          rowType: 'gm',
          kod: 'ET-03.08',
          bolumKodu: '03',
          altBaslik: '03 Tamamlama ve İlerleme - LMS',
          gosterge: 'Süresi dolan eğitim',
          birim: 'Adet',
          deger: rndPeriod(2336, 'et03_suresi_dolan', 1200).toLocaleString('tr-TR'),
          sayi: rndPeriod(2336, 'et03_suresi_dolan', 1200),
          aciklama: 'Atama geçerlilik süresi dolan eğitim sayısı',
        },

        // 04 Ön Test Son Test
        {
          id: 'et_04_01',
          rowType: 'gm',
          kod: 'ET-04.01',
          bolumKodu: '04',
          altBaslik: '04 Ön Test Son Test',
          gosterge: 'Ön test uygulanan eğitim',
          birim: 'Adet',
          deger: '21',
          sayi: 21,
          aciklama: 'Eğitim başlangıcında ön test ölçümü uygulanan eğitim sayısı',
        },
        {
          id: 'et_04_02',
          rowType: 'gm',
          kod: 'ET-04.02',
          bolumKodu: '04',
          altBaslik: '04 Ön Test Son Test',
          gosterge: 'Son test uygulanan eğitim',
          birim: 'Adet',
          deger: '21',
          sayi: 21,
          aciklama: 'Eğitim sonunda son test ölçümü uygulanan eğitim sayısı',
        },
        {
          id: 'et_04_03',
          rowType: 'gm',
          kod: 'ET-04.03',
          bolumKodu: '04',
          altBaslik: '04 Ön Test Son Test',
          gosterge: 'Ön teste katılan',
          birim: 'Kişi',
          deger: rndPeriod(1709, 'et04_on_katilan', 1100).toLocaleString('tr-TR'),
          sayi: rndPeriod(1709, 'et04_on_katilan', 1100),
          aciklama: 'Ön test değerlendirmesine katılım sağlayan kişi sayısı',
        },
        {
          id: 'et_04_04',
          rowType: 'gm',
          kod: 'ET-04.04',
          bolumKodu: '04',
          altBaslik: '04 Ön Test Son Test',
          gosterge: 'Son teste katılan',
          birim: 'Kişi',
          deger: rndPeriod(1650, 'et04_son_katilan', 1050).toLocaleString('tr-TR'),
          sayi: rndPeriod(1650, 'et04_son_katilan', 1050),
          aciklama: 'Son test değerlendirmesine katılım sağlayan kişi sayısı',
        },
        {
          id: 'et_04_05',
          rowType: 'gm',
          kod: 'ET-04.05',
          bolumKodu: '04',
          altBaslik: '04 Ön Test Son Test',
          gosterge: 'Ön test tamamlama oranı',
          birim: '%',
          deger: '%74,0',
          sayi: 74.0,
          aciklama: 'Ön test oturumunu eksiksiz tamamlayan katılımcı oranı',
        },
        {
          id: 'et_04_06',
          rowType: 'gm',
          kod: 'ET-04.06',
          bolumKodu: '04',
          altBaslik: '04 Ön Test Son Test',
          gosterge: 'Son test tamamlama oranı',
          birim: '%',
          deger: '%75,0',
          sayi: 75.0,
          aciklama: 'Son test oturumunu eksiksiz tamamlayan katılımcı oranı',
        },
        {
          id: 'et_04_07',
          rowType: 'gm',
          kod: 'ET-04.07',
          bolumKodu: '04',
          altBaslik: '04 Ön Test Son Test',
          gosterge: 'Ön test ortalama puanı',
          birim: 'Puan',
          deger: '79,11%',
          sayi: 79.11,
          aciklama: 'Eğitim öncesi katılımcıların aldığı ortalama ön test puanı',
        },
        {
          id: 'et_04_08',
          rowType: 'gm',
          kod: 'ET-04.08',
          bolumKodu: '04',
          altBaslik: '04 Ön Test Son Test',
          gosterge: 'Son test ortalama puanı',
          birim: 'Puan',
          deger: '92,13%',
          sayi: 92.13,
          aciklama: 'Eğitim sonrası katılımcıların aldığı ortalama son test puanı',
        },
        {
          id: 'et_04_09',
          rowType: 'gm',
          kod: 'ET-04.09',
          bolumKodu: '04',
          altBaslik: '04 Ön Test Son Test',
          gosterge: 'Ön test son test puan farkı',
          birim: 'Puan',
          deger: '+13,02',
          sayi: 13.02,
          aciklama: 'Eğitim süreci sonunda elde edilen ortalama başarı artışı (+13,02 puan)',
        },

        // 05 Sınav ve Başarı
        {
          id: 'et_05_01',
          rowType: 'gm',
          kod: 'ET-05.01',
          bolumKodu: '05',
          altBaslik: '05 Sınav ve Başarı',
          gosterge: 'Sınav uygulanan eğitim',
          birim: 'Adet',
          deger: '20',
          sayi: 20,
          aciklama: 'Değerlendirme sınavı gerçekleştirilen toplam eğitim modülü',
        },
        {
          id: 'et_05_02',
          rowType: 'gm',
          kod: 'ET-05.02',
          bolumKodu: '05',
          altBaslik: '05 Sınav ve Başarı',
          gosterge: 'Sınava giren kullanıcı',
          birim: 'Kişi',
          deger: rndPeriod(1290, 'et05_sinava_giren', 800).toLocaleString('tr-TR'),
          sayi: rndPeriod(1290, 'et05_sinava_giren', 800),
          aciklama: 'Sınav oturumlarına katılım sağlayan tekil kişi sayısı',
        },
        {
          id: 'et_05_03',
          rowType: 'gm',
          kod: 'ET-05.03',
          bolumKodu: '05',
          altBaslik: '05 Sınav ve Başarı',
          gosterge: 'Sınav katılım sayısı',
          birim: 'Adet',
          deger: rndPeriod(1690, 'et05_katilim_sayisi', 1000).toLocaleString('tr-TR'),
          sayi: rndPeriod(1690, 'et05_katilim_sayisi', 1000),
          aciklama: 'Gerçekleştirilen toplam sınav deneme/oturum adedi',
        },
        {
          id: 'et_05_04',
          rowType: 'gm',
          kod: 'ET-05.04',
          bolumKodu: '05',
          altBaslik: '05 Sınav ve Başarı',
          gosterge: 'Sınav ortalama puanı',
          birim: 'Puan',
          deger: '86,39%',
          sayi: 86.39,
          aciklama: 'Tüm sınav katılımcılarının genel ortalama başarı puanı',
        },
        {
          id: 'et_05_05',
          rowType: 'gm',
          kod: 'ET-05.05',
          bolumKodu: '05',
          altBaslik: '05 Sınav ve Başarı',
          gosterge: 'Sınav tamamlama oranı',
          birim: '%',
          deger: '%90,0',
          sayi: 90.0,
          aciklama: 'Sınavı başarıyla tamamlayan kullanıcıların katılanlara oranı',
        },
        {
          id: 'et_05_06',
          rowType: 'gm',
          kod: 'ET-05.06',
          bolumKodu: '05',
          altBaslik: '05 Sınav ve Başarı',
          gosterge: 'Sınav başarı oranı',
          birim: '%',
          deger: '%88,5',
          sayi: 88.5,
          aciklama: 'Geçme notunu aşarak sınavı geçen katılımcı yüzdesi',
        },

        // 06 Anket ve Değerlendirme
        {
          id: 'et_06_01',
          rowType: 'gm',
          kod: 'ET-06.01',
          bolumKodu: '06',
          altBaslik: '06 Anket ve Değerlendirme',
          gosterge: 'Yayınlanan anket',
          birim: 'Adet',
          deger: '21',
          sayi: 21,
          aciklama: 'Platformda aktif olarak yayına alınan değerlendirme anketi sayısı',
        },
        {
          id: 'et_06_02',
          rowType: 'gm',
          kod: 'ET-06.02',
          bolumKodu: '06',
          altBaslik: '06 Anket ve Değerlendirme',
          gosterge: 'Anket tanımlanan eğitim',
          birim: 'Adet',
          deger: '21',
          sayi: 21,
          aciklama: 'Sonu anketi ile ilişkilendirilen eğitim modülü sayısı',
        },
        {
          id: 'et_06_03',
          rowType: 'gm',
          kod: 'ET-06.03',
          bolumKodu: '06',
          altBaslik: '06 Anket ve Değerlendirme',
          gosterge: 'Ankete davet edilen',
          birim: 'Kişi',
          deger: rndPeriod(2010, 'et06_davet_edilen', 1300).toLocaleString('tr-TR'),
          sayi: rndPeriod(2010, 'et06_davet_edilen', 1300),
          aciklama: 'Değerlendirme anketine davet edilen toplam katılımcı sayısı',
        },
        {
          id: 'et_06_04',
          rowType: 'gm',
          kod: 'ET-06.04',
          bolumKodu: '06',
          altBaslik: '06 Anket ve Değerlendirme',
          gosterge: 'Anket tamamlayan',
          birim: 'Kişi',
          deger: rndPeriod(1659, 'et06_tamamlayan', 1000).toLocaleString('tr-TR'),
          sayi: rndPeriod(1659, 'et06_tamamlayan', 1000),
          aciklama: 'Eğitim sonu memnuniyet anketini eksiksiz tamamlayan kişi sayısı',
        },
        {
          id: 'et_06_05',
          rowType: 'gm',
          kod: 'ET-06.05',
          bolumKodu: '06',
          altBaslik: '06 Anket ve Değerlendirme',
          gosterge: 'Anket katılım oranı',
          birim: '%',
          deger: '%83,0',
          sayi: 83.0,
          aciklama: 'Katılımcıların anket tamamlama katılım yüzdesi',
        },
        {
          id: 'et_06_06',
          rowType: 'gm',
          kod: 'ET-06.06',
          bolumKodu: '06',
          altBaslik: '06 Anket ve Değerlendirme',
          gosterge: 'Genel memnuniyet',
          birim: 'Puan',
          deger: '90,74%',
          sayi: 90.74,
          aciklama: 'Katılımcıların genel eğitim memnuniyet puanı',
        },
        {
          id: 'et_06_07',
          rowType: 'gm',
          kod: 'ET-06.07',
          bolumKodu: '06',
          altBaslik: '06 Anket ve Değerlendirme',
          gosterge: 'İçerik memnuniyeti',
          birim: 'Puan',
          deger: '91,07%',
          sayi: 91.07,
          aciklama: 'Eğitim materyali ve içerik kalitesine verilen memnuniyet puanı',
        },

        // 07 Belgelendirme
        {
          id: 'et_07_01',
          rowType: 'gm',
          kod: 'ET-07.01',
          bolumKodu: '07',
          altBaslik: '07 Belgelendirme',
          gosterge: 'Belge tanımlanan eğitim',
          birim: 'Adet',
          deger: '4',
          sayi: 4,
          aciklama: 'Otomatik dijital sertifika/belge tanımlanmış eğitim modülü sayısı',
        },
        {
          id: 'et_07_02',
          rowType: 'gm',
          kod: 'ET-07.02',
          bolumKodu: '07',
          altBaslik: '07 Belgelendirme',
          gosterge: 'Belge hak eden kullanıcı',
          birim: 'Kişi',
          deger: rndPeriod(9620, 'et07_hak_eden', 6000).toLocaleString('tr-TR'),
          sayi: rndPeriod(9620, 'et07_hak_eden', 6000),
          aciklama: 'Eğitimleri başarıyla tamamlayarak belge almaya hak kazanan tekil kişi',
        },
        {
          id: 'et_07_03',
          rowType: 'gm',
          kod: 'ET-07.03',
          bolumKodu: '07',
          altBaslik: '07 Belgelendirme',
          gosterge: 'Oluşturulan dijital belge',
          birim: 'Adet',
          deger: rndPeriod(9620, 'et07_olusturulan_belge', 6000).toLocaleString('tr-TR'),
          sayi: rndPeriod(9620, 'et07_olusturulan_belge', 6000),
          aciklama: 'Sistem tarafından üretilen toplam dijital katılım/başarı belgesi adedi',
        },
        {
          id: 'et_07_04',
          rowType: 'gm',
          kod: 'ET-07.04',
          bolumKodu: '07',
          altBaslik: '07 Belgelendirme',
          gosterge: 'Belge indiren kullanıcı',
          birim: 'Kişi',
          deger: rndPeriod(8410, 'et07_indiren', 5000).toLocaleString('tr-TR'),
          sayi: rndPeriod(8410, 'et07_indiren', 5000),
          aciklama: 'Sistemden belgesini PDF olarak indiren veya görüntüleyen tekil kişi',
        },
        {
          id: 'et_07_05',
          rowType: 'gm',
          kod: 'ET-07.05',
          bolumKodu: '07',
          altBaslik: '07 Belgelendirme',
          gosterge: 'Belge hak etme oranı',
          birim: '%',
          deger: '%87,4',
          sayi: 87.4,
          aciklama: 'Tamamlanan eğitimlerde belge hak etme yüzdesi',
        },
        {
          id: 'et_07_06',
          rowType: 'gm',
          kod: 'ET-07.06',
          bolumKodu: '07',
          altBaslik: '07 Belgelendirme',
          gosterge: 'Kurum bazlı belge - Diyanet İşleri Başkanlığı',
          birim: 'Adet',
          deger: rndPeriod(4211, 'et07_diyanet', 2500).toLocaleString('tr-TR'),
          sayi: rndPeriod(4211, 'et07_diyanet', 2500),
          aciklama: 'Diyanet İşleri Başkanlığı personeli için üretilen dijital belgeler',
        },
        {
          id: 'et_07_07',
          rowType: 'gm',
          kod: 'ET-07.07',
          bolumKodu: '07',
          altBaslik: '07 Belgelendirme',
          gosterge: 'Kurum bazlı belge - Münazara',
          birim: 'Adet',
          deger: rndPeriod(2407, 'et07_munazara', 1500).toLocaleString('tr-TR'),
          sayi: rndPeriod(2407, 'et07_munazara', 1500),
          aciklama: 'Münazara turnuvası ve eğitimi için oluşturulan belgeler',
        },
        {
          id: 'et_07_08',
          rowType: 'gm',
          kod: 'ET-07.08',
          bolumKodu: '07',
          altBaslik: '07 Belgelendirme',
          gosterge: 'Kurum bazlı belge - Sağlıklı Yaşam Savunucuları',
          birim: 'Adet',
          deger: '31',
          sayi: 31,
          aciklama: 'Sağlıklı Yaşam Savunucuları katılım belgeleri',
        },
        {
          id: 'et_07_09',
          rowType: 'gm',
          kod: 'ET-07.09',
          bolumKodu: '07',
          altBaslik: '07 Belgelendirme',
          gosterge: 'Kurum bazlı belge - Diğer Kurumlar',
          birim: 'Adet',
          deger: rndPeriod(2971, 'et07_diger', 1800).toLocaleString('tr-TR'),
          sayi: rndPeriod(2971, 'et07_diger', 1800),
          aciklama: 'Diğer kamu ve sivil toplum paydaş belgeleri',
        },

        // 08 Kurumsal Eğitim
        {
          id: 'et_08_01',
          rowType: 'gm',
          kod: 'ET-08.01',
          bolumKodu: '08',
          altBaslik: '08 Kurumsal Eğitim',
          gosterge: 'Eğitim satın alan kurum',
          birim: 'Kurum',
          deger: '1',
          sayi: 1,
          aciklama: 'Ücretli veya sözleşmeli olarak eğitim satın alan kurum sayısı',
        },
        {
          id: 'et_08_02',
          rowType: 'gm',
          kod: 'ET-08.02',
          bolumKodu: '08',
          altBaslik: '08 Kurumsal Eğitim',
          gosterge: 'Eğitim demo olarak paylaşılan kurum',
          birim: 'Kurum',
          deger: '3',
          sayi: 3,
          aciklama: 'Platform test ve demo amaçlı paylaşılan kurum sayısı',
        },
        {
          id: 'et_08_03',
          rowType: 'gm',
          kod: 'ET-08.03',
          bolumKodu: '08',
          altBaslik: '08 Kurumsal Eğitim',
          gosterge: 'Ücretsiz eğitim tanımlanan kurum',
          birim: 'Kurum',
          deger: '8',
          sayi: 8,
          aciklama: 'Sosyal sorumluluk veya protokol kapsamında ücretsiz eğitim tanımlanan kurum',
        },
        {
          id: 'et_08_04',
          rowType: 'gm',
          kod: 'ET-08.04',
          bolumKodu: '08',
          altBaslik: '08 Kurumsal Eğitim',
          gosterge: 'Kurum bazlı kayıtlı kullanıcı',
          birim: 'Kişi',
          deger: '15',
          sayi: 15,
          aciklama: 'Kurumsal hesaplarda kayıtlı bulunan toplam personel/kullanıcı',
        },
        {
          id: 'et_08_05',
          rowType: 'gm',
          kod: 'ET-08.05',
          bolumKodu: '08',
          altBaslik: '08 Kurumsal Eğitim',
          gosterge: 'Kurum bazlı aktif kullanıcı',
          birim: 'Kişi',
          deger: '12',
          sayi: 12,
          aciklama: 'Kurumsal portallarda aktif işlem yapan kullanıcı sayısı',
        },
        {
          id: 'et_08_06',
          rowType: 'gm',
          kod: 'ET-08.06',
          bolumKodu: '08',
          altBaslik: '08 Kurumsal Eğitim',
          gosterge: 'Kurum bazlı tamamlama',
          birim: 'Adet',
          deger: '11',
          sayi: 11,
          aciklama: 'Kurumsal sınıflarda gerçekleştirilen toplam eğitim tamamlama adedi',
        },
        {
          id: 'et_08_07',
          rowType: 'gm',
          kod: 'ET-08.07',
          bolumKodu: '08',
          altBaslik: '08 Kurumsal Eğitim',
          gosterge: 'Kurum bazlı tamamlama oranı',
          birim: '%',
          deger: '%73,3',
          sayi: 73.3,
          aciklama: 'Kurumsal eğitimlerdeki ortalama tamamlama yüzdesi',
        },
        {
          id: 'et_08_08',
          rowType: 'gm',
          kod: 'ET-08.08',
          bolumKodu: '08',
          altBaslik: '08 Kurumsal Eğitim',
          gosterge: 'Kurum bazlı eğitim süresi',
          birim: 'Saat',
          deger: '18',
          sayi: 18,
          aciklama: 'Kurumsal katılımcıların toplam izleme/çalışma saati',
        },
        {
          id: 'et_08_09',
          rowType: 'gm',
          kod: 'ET-08.09',
          bolumKodu: '08',
          altBaslik: '08 Kurumsal Eğitim',
          gosterge: 'Kurum ataması - T.C. İçişleri Bakanlığı',
          birim: 'Adet',
          deger: rndPeriod(1840, 'et08_icisleri', 1100).toLocaleString('tr-TR'),
          sayi: rndPeriod(1840, 'et08_icisleri', 1100),
          aciklama: 'İçişleri Bakanlığı personeli LMS atama hacmi',
        },
        {
          id: 'et_08_10',
          rowType: 'gm',
          kod: 'ET-08.10',
          bolumKodu: '08',
          altBaslik: '08 Kurumsal Eğitim',
          gosterge: 'Kurum ataması - CBİKO Uzaktan Eğitim Kapısı',
          birim: 'Adet',
          deger: rndPeriod(14800, 'et08_cbiko', 9000).toLocaleString('tr-TR'),
          sayi: rndPeriod(14800, 'et08_cbiko', 9000),
          aciklama: 'Cumhurbaşkanlığı İnsan Kaynakları Ofisi portal atama hacmi',
        },

        // 09 İçerik Kullanımı
        {
          id: 'et_09_01',
          rowType: 'gm',
          kod: 'ET-09.01',
          bolumKodu: '09',
          altBaslik: '09 İçerik Kullanımı',
          gosterge: 'Video eğitim sayısı',
          birim: 'Adet',
          deger: '459',
          sayi: 459,
          aciklama: 'Platformda aktif bulunan video tabanlı eğitim modülü sayısı',
        },
        {
          id: 'et_09_02',
          rowType: 'gm',
          kod: 'ET-09.02',
          bolumKodu: '09',
          altBaslik: '09 İçerik Kullanımı',
          gosterge: 'SCORM eğitim sayısı',
          birim: 'Adet',
          deger: '193',
          sayi: 193,
          aciklama: 'SCORM paket formatında sunulan e-öğrenme modülü sayısı',
        },
        {
          id: 'et_09_03',
          rowType: 'gm',
          kod: 'ET-09.03',
          bolumKodu: '09',
          altBaslik: '09 İçerik Kullanımı',
          gosterge: 'Etkileşimli eğitim sayısı',
          birim: 'Adet',
          deger: '48',
          sayi: 48,
          aciklama: 'Etkileşimli simülasyon ve senaryo tabanlı eğitim modülü sayısı',
        },
        {
          id: 'et_09_04',
          rowType: 'gm',
          kod: 'ET-09.04',
          bolumKodu: '09',
          altBaslik: '09 İçerik Kullanımı',
          gosterge: 'İçerik açılma sayısı',
          birim: 'Adet',
          deger: rndPeriod(382410, 'et09_acilma', 240000).toLocaleString('tr-TR'),
          sayi: rndPeriod(382410, 'et09_acilma', 240000),
          aciklama: 'Kullanıcılar tarafından içeriklerin toplam görüntülenme/açılma adedi',
        },
        {
          id: 'et_09_05',
          rowType: 'gm',
          kod: 'ET-09.05',
          bolumKodu: '09',
          altBaslik: '09 İçerik Kullanımı',
          gosterge: 'Video izlenme sayısı',
          birim: 'Adet',
          deger: rndPeriod(294180, 'et09_izlenme', 180000).toLocaleString('tr-TR'),
          sayi: rndPeriod(294180, 'et09_izlenme', 180000),
          aciklama: 'Video içeriklerinin toplam oynatılma adedi',
        },
        {
          id: 'et_09_06',
          rowType: 'gm',
          kod: 'ET-09.06',
          bolumKodu: '09',
          altBaslik: '09 İçerik Kullanımı',
          gosterge: 'SCORM tamamlama oranı',
          birim: '%',
          deger: '%81,2',
          sayi: 81.2,
          aciklama: 'SCORM paketlerinde ortalama tamamlama yüzdesi',
        },
        {
          id: 'et_09_07',
          rowType: 'gm',
          kod: 'ET-09.07',
          bolumKodu: '09',
          altBaslik: '09 İçerik Kullanımı',
          gosterge: 'İçerik bazlı ilerleme',
          birim: '%',
          deger: '%72,5',
          sayi: 72.5,
          aciklama: 'Modül ve içerik bazında ortalama ilerleme durumu',
        },
        {
          id: 'et_09_08',
          rowType: 'gm',
          kod: 'ET-09.08',
          bolumKodu: '09',
          altBaslik: '09 İçerik Kullanımı',
          gosterge: 'En çok erişilen 1. Eğitim: Bağımlılıkları Anlamak',
          birim: 'Erişim',
          deger: rndPeriod(28450, 'et09_top1', 18000).toLocaleString('tr-TR'),
          sayi: rndPeriod(28450, 'et09_top1', 18000),
          aciklama: 'En yüksek erişim alan temel bağımlılık farkındalık modülü',
        },
        {
          id: 'et_09_09',
          rowType: 'gm',
          kod: 'ET-09.09',
          bolumKodu: '09',
          altBaslik: '09 İçerik Kullanımı',
          gosterge: 'En çok erişilen 2. Eğitim: Gönüllü Oryantasyon Eğitimi',
          birim: 'Erişim',
          deger: rndPeriod(22180, 'et09_top2', 14000).toLocaleString('tr-TR'),
          sayi: rndPeriod(22180, 'et09_top2', 14000),
          aciklama: 'Saha ve merkez gönüllüleri temel oryantasyon programı',
        },
        {
          id: 'et_09_10',
          rowType: 'gm',
          kod: 'ET-09.10',
          bolumKodu: '09',
          altBaslik: '09 İçerik Kullanımı',
          gosterge: 'En çok erişilen 3. Eğitim: Yeşilay Bağımlılık Önleme (TBM)',
          birim: 'Erişim',
          deger: rndPeriod(19840, 'et09_top3', 12000).toLocaleString('tr-TR'),
          sayi: rndPeriod(19840, 'et09_top3', 12000),
          aciklama: 'Türkiye Bağımlılıkla Mücadele genel eğitim modülü',
        },

        // 10 Sistem Performansı (From user screenshot)
        {
          id: 'et_10_01',
          rowType: 'gm',
          kod: 'ET-10.01',
          bolumKodu: '10',
          altBaslik: '10 Sistem Performansı',
          gosterge: 'LMS erişilebilirlik oranı',
          birim: '%',
          deger: '%99,8',
          sayi: 99.8,
          aciklama: 'LMS sunucu ve altyapısının çalışma süresi (uptime) oranı',
        },
        {
          id: 'et_10_02',
          rowType: 'gm',
          kod: 'ET-10.02',
          bolumKodu: '10',
          altBaslik: '10 Sistem Performansı',
          gosterge: 'Planlı kesinti',
          birim: 'Saat',
          deger: '4',
          sayi: 4,
          aciklama: 'Bakım ve güncelleme amacıyla gerçekleştirilen planlı kesinti süresi',
        },
        {
          id: 'et_10_03',
          rowType: 'gm',
          kod: 'ET-10.03',
          bolumKodu: '10',
          altBaslik: '10 Sistem Performansı',
          gosterge: 'Plansız kesinti',
          birim: 'Saat',
          deger: '0,5',
          sayi: 0.5,
          aciklama: 'Arıza ve teknik aksaklık kaynaklı plansız kesinti süresi',
        },
        {
          id: 'et_10_04',
          rowType: 'gm',
          kod: 'ET-10.04',
          bolumKodu: '10',
          altBaslik: '10 Sistem Performansı',
          gosterge: 'Başarısız giriş',
          birim: 'Adet',
          deger: rndPeriod(1420, 'et10_basarisiz', 800).toLocaleString('tr-TR'),
          sayi: rndPeriod(1420, 'et10_basarisiz', 800),
          aciklama: 'Şifre hatası veya yetkisiz erişim denemesi kaynaklı başarısız oturum denemeleri',
        },
        {
          id: 'et_10_05',
          rowType: 'gm',
          kod: 'ET-10.05',
          bolumKodu: '10',
          altBaslik: '10 Sistem Performansı',
          gosterge: 'SCORM çalıştırma hatası',
          birim: 'Adet',
          deger: '12',
          sayi: 12,
          aciklama: 'SCORM paket yükleme veya oynatma esnasında alınan teknik hata sayısı',
        },
        {
          id: 'et_10_06',
          rowType: 'gm',
          kod: 'ET-10.06',
          bolumKodu: '10',
          altBaslik: '10 Sistem Performansı',
          gosterge: 'Tamamlama hatası',
          birim: 'Adet',
          deger: '8',
          sayi: 8,
          aciklama: 'Eğitim tamamlama verisinin LMS veritabanına işlenemediği hata adedi',
        },
        {
          id: 'et_10_07',
          rowType: 'gm',
          kod: 'ET-10.07',
          bolumKodu: '10',
          altBaslik: '10 Sistem Performansı',
          gosterge: 'SSO entegrasyon hatası',
          birim: 'Adet',
          deger: '15',
          sayi: 15,
          aciklama: 'Kurumsal tekli oturum açma (SSO) entegrasyonunda karşılaşılan hata sayısı',
        },
        {
          id: 'et_10_08',
          rowType: 'gm',
          kod: 'ET-10.08',
          bolumKodu: '10',
          altBaslik: '10 Sistem Performansı',
          gosterge: 'Ortalama yanıt süresi',
          birim: 'Saniye',
          deger: '0,38',
          sayi: 0.38,
          aciklama: 'LMS sayfa ve API isteklerinin ortalama sunucu yanıt süresi',
        },

        // 11 Geliştirilen Eğitim Sayısı (From user screenshot)
        {
          id: 'et_11_01',
          rowType: 'gm',
          kod: 'ET-11.01',
          bolumKodu: '11',
          altBaslik: '11 Geliştirilen Eğitim Sayısı',
          gosterge: 'Yeni geliştirilen eğitim',
          birim: 'Adet',
          deger: '11',
          sayi: 11,
          aciklama: 'ISG + Ücretli eğitimler + Rise videolarından içerik geliştirilmesi',
        },
        {
          id: 'et_11_02',
          rowType: 'gm',
          kod: 'ET-11.02',
          bolumKodu: '11',
          altBaslik: '11 Geliştirilen Eğitim Sayısı',
          gosterge: 'Güncellenen eğitim',
          birim: 'Adet',
          deger: '1',
          sayi: 1,
          aciklama: 'Genel Bağımlılık',
        },
        {
          id: 'et_11_03',
          rowType: 'gm',
          kod: 'ET-11.03',
          bolumKodu: '11',
          altBaslik: '11 Geliştirilen Eğitim Sayısı',
          gosterge: 'Hazırlanan eğitim videosu',
          birim: 'Adet',
          deger: '5',
          sayi: 5,
          aciklama: 'Dönem içinde hazırlanan yeni eğitim videoları',
        },
        {
          id: 'et_11_04',
          rowType: 'gm',
          kod: 'ET-11.04',
          bolumKodu: '11',
          altBaslik: '11 Geliştirilen Eğitim Sayısı',
          gosterge: 'Üretilen video süresi',
          birim: 'Dakika',
          deger: '200',
          sayi: 200,
          aciklama: 'Hazırlanan eğitim videolarının toplam dakika süresi',
        },
        {
          id: 'et_11_05',
          rowType: 'gm',
          kod: 'ET-11.05',
          bolumKodu: '11',
          altBaslik: '11 Geliştirilen Eğitim Sayısı',
          gosterge: 'Hazırlanan SCORM paketi',
          birim: 'Adet',
          deger: '6',
          sayi: 6,
          aciklama: 'Üretilen SCORM / HTML5 e-öğrenme paketleri',
        },
        {
          id: 'et_11_06',
          rowType: 'gm',
          kod: 'ET-11.06',
          bolumKodu: '11',
          altBaslik: '11 Geliştirilen Eğitim Sayısı',
          gosterge: 'Hazırlanan etkileşimli içerik',
          birim: 'Adet',
          deger: '5',
          sayi: 5,
          aciklama: 'Geliştirilen etkileşimli modül ve materyaller',
        },
        {
          id: 'et_11_07',
          rowType: 'gm',
          kod: 'ET-11.07',
          bolumKodu: '11',
          altBaslik: '11 Geliştirilen Eğitim Sayısı',
          gosterge: 'Hazırlanan sınav / test',
          birim: 'Adet',
          deger: '5',
          sayi: 5,
          aciklama: 'Oluşturulan değerlendirme sınavı ve soru bankaları',
        },
        {
          id: 'et_11_08',
          rowType: 'gm',
          kod: 'ET-11.08',
          bolumKodu: '11',
          altBaslik: '11 Geliştirilen Eğitim Sayısı',
          gosterge: 'Hazırlanan anket',
          birim: 'Adet',
          deger: '5',
          sayi: 5,
          aciklama: 'Tasarlanan eğitim sonu memnuniyet ve geri bildirim anketleri',
        },
        {
          id: 'et_11_09',
          rowType: 'gm',
          kod: 'ET-11.09',
          bolumKodu: '11',
          altBaslik: '11 Geliştirilen Eğitim Sayısı',
          gosterge: 'Tamamlanan içerik projesi',
          birim: 'Adet',
          deger: '9',
          sayi: 9,
          aciklama: 'Başarıyla yayına alınan içerik geliştirme projesi',
        },
        {
          id: 'et_11_10',
          rowType: 'gm',
          kod: 'ET-11.10',
          bolumKodu: '11',
          altBaslik: '11 Geliştirilen Eğitim Sayısı',
          gosterge: 'Devam eden içerik projesi',
          birim: 'Adet',
          deger: '3',
          sayi: 3,
          aciklama: 'Geliştirme süreci devam eden aktif içerik projeleri',
        },
      ];

      const etCategories = Array.from(new Set(etConsolidatedRows.map((r) => String(r.altBaslik))));
      const groupBars = etCategories.map((cat) => {
        const list = etConsolidatedRows.filter((r) => r.altBaslik === cat);
        return {
          label: cat.replace(/^[0-9]+\s*/, ''),
          value: list.length,
          sub: `${list.length} resmi gösterge kalemi`,
        };
      });

      return {
        rows: etConsolidatedRows,
        kpis: [
          {
            label: 'Konsolide Alt Başlık',
            value: '11 Kategori',
            sub: `${etConsolidatedRows.length} gösterge kalemi tek raporda`,
            tone: 'emerald',
          },
          {
            label: 'Toplam Kayıtlı Kullanıcı',
            value: rndPeriod(142481, 'kpi_kayitli', 100000).toLocaleString('tr-TR'),
            sub: `${rndPeriod(104859, 'kpi_aktif', 70000).toLocaleString('tr-TR')} aktif tekil kişi (%73,6)`,
          },
          {
            label: 'Toplam Eğitim Ataması',
            value: rndPeriod(735189, 'kpi_atama', 450000).toLocaleString('tr-TR'),
            sub: `${rndPeriod(547567, 'kpi_tamam', 350000).toLocaleString('tr-TR')} tamamlama (%74,0)`,
          },
          {
            label: 'Geliştirilen / Yayınlanan',
            value: '11 Yeni Eğitim',
            sub: '200 dk video · 6 SCORM · 9 tamamlanan proje',
          },
        ],
        groupChartTitle: 'Eğitim Teknolojileri Alt Kategorilerine Göre Gösterge Dağılımı',
        groupBars,
        topChartTitle: 'En Yüksek Hacimli Eğitim Teknolojileri Göstergeleri',
        topMetricKey: 'sayi',
        topLabelKey: 'gosterge',
        secondarySectionTitle: 'Eğitim Teknolojileri 11 Modül Yönetici Özeti',
        secondaryHighlights: [
          { label: '01 Kullanıcı & Erişim', value: '142.481 Kayıtlı', detail: '104.859 aktif tekil kullanıcı (%73,6)', pct: 92, barBg: 'bg-emerald-600' },
          { label: '02 Atama & Erişim', value: '735.189 Atama', detail: '2.416 toplam, 110 aktif eğitim', pct: 88, barBg: 'bg-blue-600' },
          { label: '03 Tamamlama & İlerleme', value: '547.567 Tamamlama', detail: '%74,0 tamamlama oranı · 45.315 kişi', pct: 74, barBg: 'bg-teal-600' },
          { label: '04 Ön Test Son Test', value: '+13,02 Puan', detail: '79,11% → 92,13% başarı artışı', pct: 92, barBg: 'bg-indigo-600' },
          { label: '05 Sınav ve Başarı', value: '%90,0 Tamamlama', detail: '1.290 kullanıcı · 86,39% ortalama puan', pct: 90, barBg: 'bg-purple-600' },
          { label: '06 Anket & Değerlendirme', value: '%90,7 Memnuniyet', detail: '1.659 anket tamamlayan (%83 katılım)', pct: 91, barBg: 'bg-amber-600' },
          { label: '07 Belgelendirme', value: '9.620 Belge', detail: 'Diyanet (4.211), Münazara (2.407)', pct: 85, barBg: 'bg-rose-600' },
          { label: '08 Kurumsal Eğitim', value: '12 Kurum Atama', detail: '1 satın alan, 3 demo, 8 ücretsiz kurum', pct: 70, barBg: 'bg-sky-600' },
          { label: '09 İçerik Kullanımı', value: '459 Video / 193 SCORM', detail: '382.410 içerik açılma hacmi', pct: 84, barBg: 'bg-violet-600' },
          { label: '10 Sistem Performansı', value: '%99,8 Uptime', detail: 'Kesintisiz altyapı · 0,38 sn yanıt', pct: 99, barBg: 'bg-emerald-500' },
          { label: '11 Geliştirilen Eğitim', value: '11 Yeni Eğitim', detail: '5 video (200 dk) · 6 SCORM · 9 proje', pct: 95, barBg: 'bg-cyan-600' },
        ],
      };
    }

    const rawCourses = [
      { kod: 'BYE-01', kurum: 'Bağımsız Yaşam Eğitimleri: İş Yeri & Saha Önleme Programı', kategori: 'Bağımsız Yaşam Eğitimleri', basvuru: 16840, tamamlanan: 14200 },
      { kod: 'BYE-02', kurum: 'Yöneticiler İçin Çalışan Destek ve Kriz Müdahale', kategori: 'Bağımsız Yaşam Eğitimleri', basvuru: 4520, tamamlanan: 3800 },
      { kod: 'BRY-01', kurum: 'Sağlıklı ve Bağımsız Yaşam Bireysel Farkındalık Programı', kategori: 'Bireysel Eğitimler', basvuru: 28450, tamamlanan: 23900 },
      { kod: 'ASN-01', kurum: 'Asenkron Eğitimler: Sigarasız Yaşam & Dijital Denge LMS Modülleri', kategori: 'Asenkron Eğitimler', basvuru: 19620, tamamlanan: 16480 },
      { kod: 'SRT-01', kurum: 'Sertifika Programları: Klinik Bağımlılık Danışmanlığı (1–64 Saat)', kategori: 'Sertifika Programları', basvuru: 9420, tamamlanan: 8560 },
      { kod: 'SRT-02', kurum: 'SEM Ortaklıklı TBM Uygulayıcı Sertifikasyonu', kategori: 'Sertifika Programları', basvuru: 3180, tamamlanan: 2940 },
      { kod: 'AIL-01', kurum: 'Aile Akademisi: Ergenlikte İletişim ve Koruyucu Ebeveynlik', kategori: 'Aile Akademisi', basvuru: 22300, tamamlanan: 18750 },
      { kod: 'WBN-01', kurum: 'Canlı Akademi Webinar Serisi (Tek & Çoklu Eğitmen)', kategori: 'Webinarlar', basvuru: 34200, tamamlanan: 29800 },
      { kod: 'ETK-01', kurum: 'LMS Dijital Öğrenme & Etkileşimli Mikro-Modüller', kategori: 'Eğitim Teknolojileri', basvuru: 41600, tamamlanan: 36100 },
    ];

    const akademiRows: GenericReportRow[] = rawCourses.map((c) => {
      const basvuruSayisi = rndPeriod(c.basvuru, `${c.kod}_b`, 120);
      const ratio = c.tamamlanan / c.basvuru;
      const tamamlananSayisi = Math.min(basvuruSayisi, Math.round(basvuruSayisi * ratio));
      const sertifikaSayisi = Math.round(tamamlananSayisi * 0.92);
      return {
        id: c.kod,
        rowType: 'gm',
        kod: c.kod,
        kurum: c.kurum,
        kategori: c.kategori,
        basvuruSayisi,
        tamamlananSayisi,
        tamamlanmaOrani: Number(((tamamlananSayisi / Math.max(1, basvuruSayisi)) * 100).toFixed(1)),
        sertifikaSayisi,
      };
    });

    const totalBasvuru = akademiRows.reduce((s, r) => s + Number(r.basvuruSayisi || 0), 0);
    const totalTamam = akademiRows.reduce((s, r) => s + Number(r.tamamlananSayisi || 0), 0);
    const totalSert = akademiRows.reduce((s, r) => s + Number(r.sertifikaSayisi || 0), 0);

    const categories = Array.from(new Set(rawCourses.map((c) => c.kategori)));
    const groupBars = categories
      .map((cat) => {
        const list = akademiRows.filter((r) => r.kategori === cat);
        return {
          label: cat,
          value: list.reduce((s, r) => s + Number(r.basvuruSayisi || 0), 0),
          sub: `${list.reduce((s, r) => s + Number(r.sertifikaSayisi || 0), 0).toLocaleString('tr-TR')} sertifika`,
        };
      })
      .sort((a, b) => b.value - a.value);

    return {
      rows: akademiRows,
      kpis: [
        {
          label: 'Toplam Eğitim Başvurusu',
          value: totalBasvuru.toLocaleString('tr-TR'),
          sub: `${periodOption.label} · 6 akademi kategorisi`,
          tone: 'emerald',
        },
        {
          label: 'Tamamlanan Eğitim',
          value: totalTamam.toLocaleString('tr-TR'),
          sub: `Ortalama %${((totalTamam / Math.max(1, totalBasvuru)) * 100).toFixed(1)} tamamlama`,
        },
        {
          label: 'Verilen Sertifika',
          value: totalSert.toLocaleString('tr-TR'),
          sub: 'Doğrulanmış dijital e-sertifika',
        },
        {
          label: 'Aktif Eğitim Programı',
          value: akademiRows.length.toLocaleString('tr-TR'),
          sub: 'LMS, yüz yüze ve canlı webinar',
        },
      ],
      groupChartTitle: 'Akademi Kategorilerine Göre Başvuru Dağılımı',
      groupBars,
      topChartTitle: 'En Çok Başvuru Alan Akademi Programları',
      topMetricKey: 'basvuruSayisi',
      topLabelKey: 'kurum',
      secondarySectionTitle: 'Akademi Kategori Performans Özeti',
      secondaryHighlights: groupBars.slice(0, 6).map((b) => ({
        label: b.label,
        value: b.value.toLocaleString('tr-TR'),
        detail: b.sub,
        pct: Math.round((b.value / Math.max(1, totalBasvuru)) * 100),
        barBg: 'bg-emerald-600',
      })),
    };
  }

  // =========================================================================
  // 8. GÖNÜLLÜ YÖNETİMİ VE ŞUBE OPERASYONLARI (İl & İlçe Bazlı Filtreleme)
  // =========================================================================
  if (scope === 'gonullu_sube') {
    const hashUnit = (str: string) => {
      let h = 2166136261 ^ (randomSeed + 31);
      for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      return (Math.abs(h) % 1000) / 1000;
    };

    const getProvinceVolunteerBase = (prov: ProvinceData) => {
      const yedam = getYedamStatsForProvince(prov, period);
      const genc = getGencYesilayForProvince(prov.id);
      const baseVol =
        Math.round(
          prov.subeCount * 620 +
            yedam.toplamDanisan * 0.42 +
            genc.aktifGenc * 0.65 +
            (prov.plate === 34 ? 12400 : prov.plate === 6 ? 6800 : prov.plate === 35 ? 5200 : 380)
        );
      return rnd(baseVol, `gv_${prov.id}`, 160);
    };

    const selectedProvince =
      provinceFilter !== 'all' ? provinces.find((p) => p.id === provinceFilter) : undefined;

    // MODE C: Specific Province + Specific District selected -> District operational teams breakdown
    if (selectedProvince && districtFilter !== 'all') {
      const distList = PROVINCE_DISTRICTS_MAP[selectedProvince.id] || ['Merkez'];
      const distIdx = Math.max(0, distList.indexOf(districtFilter));
      const provBase = getProvinceVolunteerBase(selectedProvince);
      const weights = distList.map((d, i) => 0.45 + (i < 3 ? 0.65 : 0.2) + hashUnit(`${selectedProvince.id}_${d}`));
      const totalW = weights.reduce((a, b) => a + b, 0) || 1;
      const distTotalVol = Math.max(45, Math.round((provBase * weights[distIdx]) / totalW));

      const teams = [
        { kod: 'EKP-01', name: 'Gençlik & Üniversite Saha Gönüllüleri', share: 0.30, faalFactor: 0.032, hedefBase: 94 },
        { kod: 'EKP-02', name: 'TBM Okul & Akran Farkındalık Ekibi', share: 0.24, faalFactor: 0.029, hedefBase: 91 },
        { kod: 'EKP-03', name: 'Kadın Komisyonu & Aile Ziyaret Grubu', share: 0.20, faalFactor: 0.025, hedefBase: 93 },
        { kod: 'EKP-04', name: 'Mahalle & Esnaf Saha İletişim Timi', share: 0.16, faalFactor: 0.022, hedefBase: 88 },
        { kod: 'EKP-05', name: 'Etkinlik, Stand & Kampanya Destek Ekibi', share: 0.10, faalFactor: 0.019, hedefBase: 86 },
      ];

      const teamRows: GenericReportRow[] = teams.map((t, idx) => {
        const gonulluSayisi = Math.max(12, Math.round(distTotalVol * t.share));
        const faaliyetSayisi = Math.max(3, Math.round(gonulluSayisi * t.faalFactor * pFactor * 4.5));
        const hedefOrani = Math.min(100, rnd(t.hedefBase, `dt_${selectedProvince.id}_${districtFilter}_${idx}`, 74));
        const gorevSaati = Math.max(40, Math.round(gonulluSayisi * 2.15 * pFactor));
        return {
          id: `${selectedProvince.id}_${districtFilter}_${t.kod}`,
          rowType: 'province',
          provinceRef: selectedProvince,
          kod: `${String(selectedProvince.plate).padStart(2, '0')}-${t.kod}`,
          kurum: t.name,
          sehir: `${selectedProvince.name} / ${districtFilter}`,
          gonulluSayisi,
          faaliyetSayisi,
          hedefOrani,
          gorevSaati,
        };
      });

      const totalGon = teamRows.reduce((s, r) => s + Number(r.gonulluSayisi || 0), 0);
      const totalFaal = teamRows.reduce((s, r) => s + Number(r.faaliyetSayisi || 0), 0);
      const totalSaat = teamRows.reduce((s, r) => s + Number(r.gorevSaati || 0), 0);
      const avgHedef = teamRows.reduce((s, r) => s + Number(r.hedefOrani || 0), 0) / teamRows.length;

      return {
        rows: teamRows,
        kpis: [
          {
            label: `${districtFilter} Kayıtlı Gönüllü`,
            value: totalGon.toLocaleString('tr-TR'),
            sub: `${selectedProvince.name} ili · ilçe CRM havuzu`,
            tone: 'emerald',
          },
          {
            label: 'İlçe Dönem Faaliyeti',
            value: totalFaal.toLocaleString('tr-TR'),
            sub: `${periodOption.label} · 5 aktif saha ekibi`,
          },
          {
            label: 'Toplam Gönüllülük Saati',
            value: totalSaat.toLocaleString('tr-TR'),
            sub: `Gönüllü başı ${(totalSaat / Math.max(1, totalGon)).toFixed(1)} saat`,
          },
          {
            label: 'İlçe Hedef Gerçekleşme',
            value: `%${avgHedef.toFixed(1)}`,
            sub: 'İlçe temsilciliği performans ortalaması',
          },
        ],
        groupChartTitle: `${selectedProvince.name} / ${districtFilter} — Ekip Bazlı Gönüllü Dağılımı`,
        groupBars: teamRows
          .map((r) => ({
            label: String(r.kurum),
            value: Number(r.gonulluSayisi || 0),
            sub: `${r.faaliyetSayisi} faaliyet · %${r.hedefOrani} hedef`,
          }))
          .sort((a, b) => b.value - a.value),
        topChartTitle: `${districtFilter} İlçesi Operasyon Grupları`,
        topMetricKey: 'gonulluSayisi',
        topLabelKey: 'kurum',
        secondarySectionTitle: '',
        secondaryHighlights: [],
      };
    }

    // MODE B: Specific Province selected -> All authentic districts of that province!
    if (selectedProvince) {
      const distList = PROVINCE_DISTRICTS_MAP[selectedProvince.id] || ['Merkez'];
      const provBase = getProvinceVolunteerBase(selectedProvince);
      const weights = distList.map((d, i) => 0.45 + (i < 3 ? 0.65 : 0.2) + hashUnit(`${selectedProvince.id}_${d}`));
      const totalW = weights.reduce((a, b) => a + b, 0) || 1;

      const distRows: GenericReportRow[] = distList.map((distName, idx) => {
        const gonulluSayisi = Math.max(40, Math.round((provBase * weights[idx]) / totalW));
        const aktifUye = Math.max(18, Math.round(gonulluSayisi * (0.42 + hashUnit(`au_${distName}`) * 0.22)));
        const faaliyetSayisi = Math.max(4, Math.round((gonulluSayisi / 36) * pFactor + 3));
        const hedefOrani = Math.min(100, Math.max(72, Math.round(80 + hashUnit(`hd_${selectedProvince.id}_${distName}`) * 20)));
        const gorevSaati = Math.max(85, Math.round(aktifUye * 4.4 * pFactor));
        const platePrefix = selectedProvince.plate === 0 ? 'KKTC' : String(selectedProvince.plate).padStart(2, '0');
        return {
          id: `${selectedProvince.id}_dist_${idx}`,
          rowType: 'province',
          provinceRef: selectedProvince,
          kod: `${platePrefix}-${String(idx + 1).padStart(2, '0')}`,
          ilce: distName,
          sehir: selectedProvince.name,
          gonulluSayisi,
          aktifUye,
          faaliyetSayisi,
          hedefOrani,
          gorevSaati,
        };
      });

      const totalGon = distRows.reduce((s, r) => s + Number(r.gonulluSayisi || 0), 0);
      const totalAktif = distRows.reduce((s, r) => s + Number(r.aktifUye || 0), 0);
      const totalFaal = distRows.reduce((s, r) => s + Number(r.faaliyetSayisi || 0), 0);
      const totalSaat = distRows.reduce((s, r) => s + Number(r.gorevSaati || 0), 0);
      const avgHedef = distRows.reduce((s, r) => s + Number(r.hedefOrani || 0), 0) / Math.max(1, distRows.length);

      const sortedDistrictBars = [...distRows]
        .sort((a, b) => Number(b.gonulluSayisi || 0) - Number(a.gonulluSayisi || 0))
        .slice(0, 8)
        .map((r) => ({
          label: String(r.ilce),
          value: Number(r.gonulluSayisi || 0),
          sub: `${r.faaliyetSayisi} faaliyet · %${r.hedefOrani} hedef`,
        }));

      return {
        rows: distRows,
        kpis: [
          {
            label: `${selectedProvince.name} Kayıtlı Gönüllü`,
            value: totalGon.toLocaleString('tr-TR'),
            sub: `${distRows.length} ilçe · ${totalAktif.toLocaleString('tr-TR')} aktif saha gönüllüsü`,
            tone: 'emerald',
          },
          {
            label: 'İlçe Temsilcilik Sayısı',
            value: distRows.length.toLocaleString('tr-TR'),
            sub: `${selectedProvince.subeCount} ana şube koordinasyonunda`,
          },
          {
            label: 'Dönem Saha Faaliyeti',
            value: totalFaal.toLocaleString('tr-TR'),
            sub: `${periodOption.label} · ${totalSaat.toLocaleString('tr-TR')} gönüllülük saati`,
          },
          {
            label: 'İlçe Hedef Gerçekleşme',
            value: `%${avgHedef.toFixed(1)}`,
            sub: `${selectedProvince.name} ilçeleri KPI ortalaması`,
          },
        ],
        groupChartTitle: `${selectedProvince.name} İlçelerine Göre Gönüllü Dağılımı (İlk 8 İlçe)`,
        groupBars: sortedDistrictBars,
        topChartTitle: `${selectedProvince.name} — En Yüksek Gönüllülü İlçeler`,
        topMetricKey: 'gonulluSayisi',
        topLabelKey: 'ilce',
        secondarySectionTitle: '',
        secondaryHighlights: [],
      };
    }

    // MODE A: All Provinces (81 İl + KKTC) with district count and regional rollup
    const allProvRows: GenericReportRow[] = provinces.map((prov) => {
      const distCount = (PROVINCE_DISTRICTS_MAP[prov.id] || ['Merkez']).length;
      const gonulluSayisi = getProvinceVolunteerBase(prov);
      const faaliyetSayisi = Math.max(6, Math.round((gonulluSayisi / 48) * pFactor + prov.subeCount * 4));
      const hedefOrani = Math.min(100, Math.max(76, Math.round(82 + hashUnit(`ph_${prov.id}`) * 18)));
      const gorevSaati = Math.max(180, Math.round(gonulluSayisi * 1.95 * pFactor));
      return {
        id: `gs_${prov.id}`,
        rowType: 'province',
        provinceRef: prov,
        plate: prov.plate,
        kurum: `${prov.name} Şube & Gönüllü Ağı`,
        name: prov.name,
        region: prov.region,
        ilceSayisi: distCount,
        gonulluSayisi,
        faaliyetSayisi,
        hedefOrani,
        gorevSaati,
      };
    });

    const totalGonullu = allProvRows.reduce((s, r) => s + Number(r.gonulluSayisi || 0), 0);
    const totalFaaliyet = allProvRows.reduce((s, r) => s + Number(r.faaliyetSayisi || 0), 0);
    const totalSaat = allProvRows.reduce((s, r) => s + Number(r.gorevSaati || 0), 0);
    const totalIlce = allProvRows.reduce((s, r) => s + Number(r.ilceSayisi || 0), 0);
    const avgHedef =
      allProvRows.reduce((s, r) => s + Number(r.hedefOrani || 0), 0) / Math.max(1, allProvRows.length);

    const regionBars = TURKEY_REGIONS.map((reg) => {
      const list = allProvRows.filter((r) => r.region === reg);
      return {
        label: reg,
        value: list.reduce((s, r) => s + Number(r.gonulluSayisi || 0), 0),
        sub: `${list.length} il · ${list.reduce((s, r) => s + Number(r.ilceSayisi || 0), 0)} ilçe`,
      };
    })
      .filter((b) => b.value > 0)
      .sort((a, b) => b.value - a.value);

    return {
      rows: allProvRows,
      kpis: [
        {
          label: 'CRM Kayıtlı Gönüllü',
          value: totalGonullu.toLocaleString('tr-TR'),
          sub: `81 İl + KKTC · ${totalIlce.toLocaleString('tr-TR')} ilçe kapsamı`,
          tone: 'emerald',
        },
        {
          label: 'Dönem Saha Faaliyeti',
          value: totalFaaliyet.toLocaleString('tr-TR'),
          sub: `${periodOption.label} · 120 şube koordinasyonu`,
        },
        {
          label: 'Toplam Gönüllülük Saati',
          value: totalSaat.toLocaleString('tr-TR'),
          sub: 'İl ve ilçe bazlı saha görev hacmi',
        },
        {
          label: 'Şube Hedef Gerçekleşme',
          value: `%${avgHedef.toFixed(1)}`,
          sub: 'İl/ilçe filtresi ile detay kırılım alınabilir',
        },
      ],
      groupChartTitle: 'Bölgelere Göre Kayıtlı Gönüllü Dağılımı',
      groupBars: regionBars,
      topChartTitle: 'Gönüllü Sayısına Göre İlk 10 İl Operasyonu',
      topMetricKey: 'gonulluSayisi',
      topLabelKey: 'kurum',
      secondarySectionTitle: '',
      secondaryHighlights: [],
    };
  }

  // =========================================================================
  // 9. İDARİ VE TEKNİK İŞLER DİREKTÖRLÜĞÜ (Genel Özet + 4 Alt Rapor)
  // =========================================================================
  if (scope === 'idari_teknik') {
    // SUB-REPORT 9A: ARAÇ RAPORU
    if (subReport === 'arac_raporu') {
      const rawFleet = [
        { kod: '34 YSL 001', kurum: 'Renault Megane · Genel Müdürlük Makam', kategori: 'Binek · Makam', lokasyon: 'İstanbul / Sepetçiler Kasrı', km: 28400, bakim: 100, durum: 'Aktif Görevde' },
        { kod: '34 YSL 014', kurum: 'Ford Tourneo Custom · YEDAM Saha Ekibi', kategori: 'Minibüs · Saha', lokasyon: 'İstanbul Avrupa YEDAM', km: 36200, bakim: 97, durum: 'Aktif Görevde' },
        { kod: '34 YSL 028', kurum: 'Ford Transit 350L · Merkez Lojistik Dağıtım', kategori: 'Panelvan · Lojistik', lokasyon: 'İstanbul / Tuzla Deposu', km: 54800, bakim: 95, durum: 'Sevkiyatta' },
        { kod: '06 YSL 106', kurum: 'VW Transporter · Ankara Bölge Koordinasyon', kategori: 'Minibüs · Saha', lokasyon: 'Ankara / Yenimahalle', km: 41600, bakim: 98, durum: 'Aktif Görevde' },
        { kod: '35 YSL 035', kurum: 'Fiat Egea Cross · Ege Bölge Şube Destek', kategori: 'Binek · Saha', lokasyon: 'İzmir / Bornova', km: 31900, bakim: 96, durum: 'Aktif Görevde' },
        { kod: '81 YSL 081', kurum: 'Toyota Hilux 4x4 · Düzce Kamp Teknik Destek', kategori: 'Pick-Up · Teknik', lokasyon: 'Düzce / Yaylagöl Kampı', km: 26500, bakim: 94, durum: 'Aktif Görevde' },
        { kod: '16 YSL 016', kurum: 'Mercedes Sprinter · Bursa REHAB Hasta Nakil', kategori: 'Özel Amaçlı · Klinik', lokasyon: 'Bursa REHAB Merkezi', km: 38700, bakim: 99, durum: 'Aktif Görevde' },
        { kod: '80 YSL 080', kurum: 'Ford Ranger 4x4 · Osmaniye Kamp Operasyon', kategori: 'Pick-Up · Teknik', lokasyon: 'Osmaniye / Aslantaş Kampı', km: 22800, bakim: 92, durum: 'Periyodik Bakımda' },
        { kod: '34 YSL 045', kurum: 'Isuzu NPR · 81 İl Materyal Sevkiyat Kamyonu', kategori: 'Kamyonet · Lojistik', lokasyon: 'İstanbul / Tuzla Deposu', km: 62400, bakim: 93, durum: 'Sevkiyatta' },
        { kod: '34 YSL 062', kurum: 'TOGG T10X · Genel Merkez Elektrikli Filo', kategori: 'Elektrikli SUV', lokasyon: 'İstanbul / Sepetçiler Kasrı', km: 19400, bakim: 100, durum: 'Aktif Görevde' },
      ];

      const rows: GenericReportRow[] = rawFleet.map((v) => ({
        id: v.kod,
        rowType: 'gm',
        kod: v.kod,
        kurum: v.kurum,
        kategori: v.kategori,
        lokasyon: v.lokasyon,
        donemKm: rndPeriod(v.km, `flt_${v.kod}`, 1800),
        bakimSkoru: Math.min(100, rnd(v.bakim, `flb_${v.kod}`, 86)),
        durum: v.durum,
      }));

      const totalKm = rows.reduce((s, r) => s + Number(r.donemKm || 0), 0);
      const avgBakim = rows.reduce((s, r) => s + Number(r.bakimSkoru || 0), 0) / rows.length;
      const classes = Array.from(new Set(rows.map((r) => String(r.kategori))));

      return {
        rows,
        kpis: [
          {
            label: 'Kurumsal Araç Filosu',
            value: `${rnd(68, 'flt_tot', 48)} Araç`,
            sub: `${rows.length} ana filo birimi detaylandırıldı`,
            tone: 'emerald',
          },
          {
            label: 'Dönem Toplam Mesafe',
            value: `${totalKm.toLocaleString('tr-TR')} km`,
            sub: `${periodOption.label} GPS takip kayıtları`,
          },
          {
            label: 'Bakım & Muayene Uyumu',
            value: `%${avgBakim.toFixed(1)}`,
            sub: 'Periyodik servis & sigorta uyumluluğu',
          },
          {
            label: 'Aktif Görev Oranı',
            value: `%${rnd(94, 'flt_act', 86)}`,
            sub: 'Filo hazır bulunuşluk oranı',
          },
        ],
        groupChartTitle: 'Araç Sınıfına Göre Dönem Kilometre Dağılımı (km)',
        groupBars: classes
          .map((cls) => {
            const list = rows.filter((r) => r.kategori === cls);
            return {
              label: cls,
              value: list.reduce((s, r) => s + Number(r.donemKm || 0), 0),
              sub: `${list.length} araç grubu`,
            };
          })
          .sort((a, b) => b.value - a.value),
        topChartTitle: 'Kullanım Mesafesine Göre Filo Araçları (km)',
        topMetricKey: 'donemKm',
        topLabelKey: 'kurum',
        secondarySectionTitle: 'Filo Yakıt & Operasyon Özeti',
        secondaryHighlights: [
          { label: 'Lojistik & Sevkiyat', value: `${Math.round(totalKm * 0.34).toLocaleString('tr-TR')} km`, detail: '81 il materyal dağıtımı', pct: 34, barBg: 'bg-emerald-600' },
          { label: 'YEDAM & REHAB Saha', value: `${Math.round(totalKm * 0.38).toLocaleString('tr-TR')} km`, detail: 'Klinik ve şube destek araçları', pct: 38, barBg: 'bg-sky-600' },
          { label: 'Elektrikli & Hibrit Payı', value: `%${rnd(18, 'flt_ev', 12)}`, detail: 'TOGG ve düşük emisyon dönüşümü', pct: 18, barBg: 'bg-teal-600' },
          { label: 'Ortalama Yakıt Verimi', value: '6,8 L/100km', detail: 'Telemetri ve rota optimizasyonu', pct: 86, barBg: 'bg-amber-500' },
        ],
      };
    }

    // SUB-REPORT 9B: DEPO RAPORU
    if (subReport === 'depo_raporu') {
      const rawInventory = [
        { kod: 'DEP-1001', kurum: 'TBM İlkokul & Ortaokul Eğitim Seti (2026)', kategori: 'Eğitim & TBM Materyali', lokasyon: 'İstanbul Merkez Deposu (Tuzla)', stok: 148500, esik: 40000, durum: 'Yeterli' },
        { kod: 'DEP-1002', kurum: 'YEDAM 115 Farkındalık Broşür & Afiş Paketi', kategori: 'Eğitim & TBM Materyali', lokasyon: 'Ankara Bölge Deposu', stok: 64200, esik: 25000, durum: 'Yeterli' },
        { kod: 'DEP-1003', kurum: 'Genç Yeşilay Gönüllü Yeleği & Rozet Kiti', kategori: 'Kurumsal Yayın & Promosyon', lokasyon: 'İstanbul Merkez Deposu (Tuzla)', stok: 4120, esik: 5000, durum: 'Kritik Stok' },
        { kod: 'DEP-1004', kurum: 'Yeşilay Haftası Stand & Roll-Up Seti', kategori: 'Kamp & Saha Ekipmanı', lokasyon: 'İstanbul Merkez Deposu (Tuzla)', stok: 1840, esik: 600, durum: 'Sevkiyatta' },
        { kod: 'DEP-1005', kurum: 'Kamp Merkezi 4 Mevsim Uyku Tulumu & Mat', kategori: 'Kamp & Saha Ekipmanı', lokasyon: 'Düzce Kamp Deposu', stok: 2650, esik: 1000, durum: 'Yeterli' },
        { kod: 'DEP-1006', kurum: 'Bungalov & Konaklama Tekstil Yenileme Seti', kategori: 'Kamp & Saha Ekipmanı', lokasyon: 'Düzce Kamp Deposu', stok: 920, esik: 1200, durum: 'Kritik Stok' },
        { kod: 'DEP-1007', kurum: 'A4 Kurumsal Antetli & Protokol Dosyası', kategori: 'Sarf & Hijyen', lokasyon: 'Sepetçiler Kasrı Deposu', stok: 32400, esik: 10000, durum: 'Yeterli' },
        { kod: 'DEP-1008', kurum: 'YEDAM Görüşme Odası Ergonomik Demirbaş Seti', kategori: 'Demirbaş & Ofis', lokasyon: 'Ankara Bölge Deposu', stok: 310, esik: 120, durum: 'Sevkiyatta' },
      ];

      const rows: GenericReportRow[] = rawInventory.map((item) => {
        const mevcutStok = rnd(item.stok, `inv_${item.kod}`, Math.round(item.esik * 0.6));
        const durum = mevcutStok < item.esik ? 'Kritik Stok' : item.durum;
        return {
          id: item.kod,
          rowType: 'gm',
          kod: item.kod,
          kurum: item.kurum,
          kategori: item.kategori,
          lokasyon: item.lokasyon,
          mevcutStok,
          kritikEsik: item.esik,
          durum,
        };
      });

      const totalUnits = rows.reduce((s, r) => s + Number(r.mevcutStok || 0), 0);
      const kritikCount = rows.filter((r) => r.durum === 'Kritik Stok').length;

      const warehouses = [
        { name: 'İstanbul Merkez Deposu (Tuzla)', area: 3200, occ: 84 },
        { name: 'Ankara Bölge Deposu', area: 1400, occ: 76 },
        { name: 'Düzce Kamp Deposu', area: 1000, occ: 68 },
        { name: 'Sepetçiler Kasrı Deposu', area: 850, occ: 71 },
      ];

      return {
        rows,
        kpis: [
          {
            label: 'Toplam Depo Stok Adedi',
            value: totalUnits.toLocaleString('tr-TR'),
            sub: '4 lojistik deposu · 1.284 aktif SKU',
            tone: 'emerald',
          },
          {
            label: 'Toplam Kapalı Depo Alanı',
            value: '6.450 m²',
            sub: 'Tuzla, Sepetçiler, Ankara ve Düzce',
          },
          {
            label: 'Kritik Stok Kalemi',
            value: kritikCount.toLocaleString('tr-TR'),
            sub: 'Minimum eşik altında sipariş bekleyen',
          },
          {
            label: 'Ortalama Depo Doluluğu',
            value: `%${rnd(75, 'dep_occ', 66)}`,
            sub: `${periodOption.label} · 81 ile sevkiyat`,
          },
        ],
        groupChartTitle: 'Depolara Göre Stok Adedi Dağılımı',
        groupBars: warehouses.map((w) => {
          const list = rows.filter((r) => r.lokasyon === w.name);
          return {
            label: w.name,
            value: list.reduce((s, r) => s + Number(r.mevcutStok || 0), 0),
            sub: `${w.area.toLocaleString('tr-TR')} m² · %${w.occ} doluluk`,
          };
        }),
        topChartTitle: 'Stok Miktarına Göre Depo Kalemleri',
        topMetricKey: 'mevcutStok',
        topLabelKey: 'kurum',
        secondarySectionTitle: '4 Ana Depo Kapasite & Doluluk Özeti',
        secondaryHighlights: warehouses.map((w) => ({
          label: w.name.split('(')[0].trim(),
          value: `%${w.occ} Doluluk`,
          detail: `${w.area.toLocaleString('tr-TR')} m² kapalı lojistik alanı`,
          pct: w.occ,
          barBg: w.occ >= 80 ? 'bg-amber-500' : 'bg-emerald-600',
        })),
      };
    }

    // SUB-REPORT 9C: AKTİF İNŞAİ PROJELER RAPORU
    if (subReport === 'insai_projeler') {
      const rows: GenericReportRow[] = TADILAT_KURULUM_PROJELERI.map((p) => ({
        id: p.kod,
        rowType: 'gm',
        kod: p.kod,
        kurum: p.ad,
        kategori: p.kategori,
        lokasyon: p.lokasyon,
        butceMilyon: Number((rnd(Math.round(p.butceM * 10), `insb_${p.kod}`, 50) / 10).toFixed(1)),
        ilerleme: Math.min(100, rnd(p.ilerleme, `insp_${p.kod}`, 25)),
        durum: `${p.asama} (${p.durum})`,
      }));

      const totalBudget = rows.reduce((s, r) => s + Number(r.butceMilyon || 0), 0);
      const avgProg = rows.reduce((s, r) => s + Number(r.ilerleme || 0), 0) / rows.length;

      return {
        rows,
        kpis: [
          {
            label: 'Aktif İnşai Proje',
            value: rows.length.toLocaleString('tr-TR'),
            sub: 'Yeni tesis, restorasyon ve GES yatırımları',
            tone: 'emerald',
          },
          {
            label: 'Toplam Yatırım Bütçesi',
            value: `${totalBudget.toLocaleString('tr-TR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} M ₺`,
            sub: '2026 onaylı yapım & tadilat ödeneği',
          },
          {
            label: 'Ortalama Fiziki Gerçekleşme',
            value: `%${avgProg.toFixed(1)}`,
            sub: `${periodOption.label} şantiye hak ediş ortalaması`,
          },
          {
            label: 'Planlı Teslim (2026 İçi)',
            value: `${rows.filter((r) => Number(r.ilerleme || 0) >= 65).length} Proje`,
            sub: 'Yıl sonu devreye alınacak tesisler',
          },
        ],
        groupChartTitle: 'Aktif İnşai Projeler Fiziki İlerleme (%)',
        groupBars: rows
          .map((r) => ({
            label: String(r.kurum),
            value: Number(r.ilerleme || 0),
            sub: `${r.butceMilyon} M ₺ · ${r.lokasyon}`,
          }))
          .sort((a, b) => b.value - a.value),
        topChartTitle: 'Bütçe Büyüklüğüne Göre İnşai Projeler (M ₺)',
        topMetricKey: 'butceMilyon',
        topLabelKey: 'kurum',
        secondarySectionTitle: 'Yatırım Türüne Göre İnşai Portföy',
        secondaryHighlights: [
          { label: 'Yeni Sağlık & Kamp Tesisi', value: '177,2 M ₺', detail: 'Gaziantep REHAB, Ankara Kampüs, Osmaniye', pct: 72, barBg: 'bg-emerald-600' },
          { label: 'Restorasyon & YEDAM Kurulum', value: '42,7 M ₺', detail: 'Sepetçiler Kasrı & yeni klinikler', pct: 85, barBg: 'bg-sky-600' },
          { label: 'GES & Enerji Verimliliği', value: '14,6 M ₺', detail: 'Bursa & Kayseri REHAB yenilenebilir enerji', pct: 54, barBg: 'bg-amber-500' },
          { label: 'Yangın & Mekanik Güvenlik', value: '9,8 M ₺', detail: '12 ilde İSG uyumluluk revizyonu', pct: 85, barBg: 'bg-violet-600' },
        ],
      };
    }

    // SUB-REPORT 9D: TAŞINMAZ RAPORU (İdari & Teknik Tesis Envanteri)
    if (subReport === 'tasinmaz_raporu') {
      const rawAssets = [
        { kod: 'TSN-IST-01', kurum: 'Sepetçiler Kasrı Genel Merkez Yerleşkesi', kategori: 'Kamu Tahsisi (Tarihi)', lokasyon: 'İstanbul / Fatih', alan: 6850, bakim: 98, durum: 'Aktif · GM' },
        { kod: 'TSN-IST-02', kurum: 'İstanbul Tuzla Merkez Lojistik ve Depo Tesisi', kategori: 'Vakıf Mülkiyeti', lokasyon: 'İstanbul / Tuzla', alan: 3200, bakim: 95, durum: 'Aktif · Depo' },
        { kod: 'TSN-DZC-01', kurum: 'Düzce Yaylagöl Gençlik & Doğa Kampüsü', kategori: 'Kamu Tahsisi (49 Yıl)', lokasyon: 'Düzce / Gölyaka', alan: 12400, bakim: 96, durum: 'Aktif · Kamp' },
        { kod: 'TSN-OSM-01', kurum: 'Osmaniye Aslantaş Gençlik & Bungalov Kampı', kategori: 'Kamu Tahsisi (49 Yıl)', lokasyon: 'Osmaniye / Kadirli', alan: 9800, bakim: 94, durum: 'Aktif · Kamp' },
        { kod: 'TSN-BRS-01', kurum: 'Bursa Yeşilay Rehabilitasyon Merkezi (REHAB)', kategori: 'Vakıf Mülkiyeti', lokasyon: 'Bursa / Nilüfer', alan: 5400, bakim: 97, durum: 'Aktif · Klinik' },
        { kod: 'TSN-KYS-01', kurum: 'Kayseri Yeşilay Rehabilitasyon Merkezi (REHAB)', kategori: 'Vakıf Mülkiyeti', lokasyon: 'Kayseri / İncesu', alan: 5100, bakim: 96, durum: 'Aktif · Klinik' },
        { kod: 'TSN-DYB-01', kurum: 'Diyarbakır Yeşilay Rehabilitasyon Merkezi (REHAB)', kategori: 'Vakıf Mülkiyeti', lokasyon: 'Diyarbakır / Sur', alan: 4950, bakim: 95, durum: 'Aktif · Klinik' },
        { kod: 'TSN-ANK-01', kurum: 'Ankara Bölge Koordinasyon & Lojistik Binası', kategori: 'Vakıf Mülkiyeti', lokasyon: 'Ankara / Yenimahalle', alan: 2850, bakim: 93, durum: 'Aktif · Bölge' },
        { kod: 'TSN-IZM-01', kurum: 'İzmir Ege Bölge Hizmet & Gençlik Binası', kategori: 'Kiralık (Uzun Dönem)', lokasyon: 'İzmir / Konak', alan: 1920, bakim: 91, durum: 'Aktif · Şube' },
        { kod: 'TSN-IST-03', kurum: 'Yeşilay Teknoloji & İştirakler Ar-Ge Ofisi', kategori: 'Kiralık (Teknopark)', lokasyon: 'İstanbul / Ümraniye', alan: 2400, bakim: 99, durum: 'Aktif · İştirak' },
      ];

      const rows: GenericReportRow[] = rawAssets.map((a) => ({
        id: a.kod,
        rowType: 'gm',
        kod: a.kod,
        kurum: a.kurum,
        kategori: a.kategori,
        lokasyon: a.lokasyon,
        kapaliAlanM2: rnd(a.alan, `tsn_${a.kod}`, 1000),
        bakimSkoru: Math.min(100, rnd(a.bakim, `tsb_${a.kod}`, 86)),
        durum: a.durum,
      }));

      const totalArea = rows.reduce((s, r) => s + Number(r.kapaliAlanM2 || 0), 0);
      const avgBakim = rows.reduce((s, r) => s + Number(r.bakimSkoru || 0), 0) / rows.length;
      const cats = Array.from(new Set(rows.map((r) => String(r.kategori))));

      return {
        rows,
        kpis: [
          {
            label: 'Ana Tesis & Taşınmaz',
            value: `${rows.length} Ana Tesis`,
            sub: 'Türkiye geneli 243 taşınmaz portföyü içinde',
            tone: 'emerald',
          },
          {
            label: 'Toplam Kapalı Alan',
            value: `${totalArea.toLocaleString('tr-TR')} m²`,
            sub: 'Genel Merkez, kamp, REHAB ve depolar',
          },
          {
            label: 'Ortalama Teknik Bakım Puanı',
            value: `%${avgBakim.toFixed(1)}`,
            sub: 'Elektrik, HVAC, yangın ve İSG denetimi',
          },
          {
            label: 'Mülkiyet & Tahsis Oranı',
            value: `%${Math.round((rows.filter((r) => !String(r.kategori).includes('Kiralık')).length / rows.length) * 100)}`,
            sub: 'Vakıf mülkiyeti ve uzun vadeli kamu tahsisi',
          },
        ],
        groupChartTitle: 'Mülkiyet Statüsüne Göre Kapalı Alan (m²)',
        groupBars: cats
          .map((c) => {
            const list = rows.filter((r) => r.kategori === c);
            return {
              label: c,
              value: list.reduce((s, r) => s + Number(r.kapaliAlanM2 || 0), 0),
              sub: `${list.length} tesis`,
            };
          })
          .sort((a, b) => b.value - a.value),
        topChartTitle: 'Kapalı Alana Göre Ana Tesisler (m²)',
        topMetricKey: 'kapaliAlanM2',
        topLabelKey: 'kurum',
        secondarySectionTitle: 'Tesis Teknik & Enerji Durumu',
        secondaryHighlights: [
          { label: 'Vakıf Mülkiyeti', value: `${rows.filter((r) => String(r.kategori).includes('Vakıf')).length} Tesis`, detail: 'Tuzla, REHAB ve Ankara Bölge', pct: 44, barBg: 'bg-emerald-600' },
          { label: 'Kamu Tahsisi', value: `${rows.filter((r) => String(r.kategori).includes('Kamu')).length} Tesis`, detail: 'Sepetçiler Kasrı ve 2 Kamp Merkezi', pct: 33, barBg: 'bg-sky-600' },
          { label: 'Kiralık Hizmet Binası', value: `${rows.filter((r) => String(r.kategori).includes('Kiralık')).length} Tesis`, detail: 'Teknopark & bölge ofisleri', pct: 23, barBg: 'bg-amber-500' },
          { label: 'İSG & Yangın Uyumu', value: '%98,4', detail: 'Tüm ana yerleşkelerde güncel rapor', pct: 98, barBg: 'bg-teal-600' },
        ],
      };
    }

    // Default: idari_teknik 'tumu'
    const rawOps = [
      { kod: 'IDR-101', kurum: 'Kurumsal Araç Filo & Görevlendirme Yönetimi', kategori: 'Filo & Ulaşım', lokasyon: 'Genel Merkez (Sepetçiler Kasrı)', talep: 2208, sla: 98, durum: 'Aktif' },
      { kod: 'IDR-102', kurum: '7/24 Fiziki Güvenlik & Ziyaretçi Kabul Sistemi', kategori: 'Güvenlik & İSG', lokasyon: 'Genel Merkez & Ek Binalar', talep: 1104, sla: 100, durum: 'Aktif' },
      { kod: 'IDR-103', kurum: 'Temizlik, Hijyen ve Çevre Düzenleme Hizmetleri', kategori: 'Tesis & Destek', lokasyon: 'İstanbul Kampüs & YEDAM', talep: 1752, sla: 96, durum: 'Aktif' },
      { kod: 'IDR-104', kurum: 'Yemekhane, Protokol İkram ve Etkinlik Lojistiği', kategori: 'Tesis & Destek', lokasyon: 'Sepetçiler Kasrı', talep: 1416, sla: 95, durum: 'Yoğun' },
      { kod: 'IDR-105', kurum: '81 İl Şube Materyal Dağıtım & Kargo Sevkiyatı', kategori: 'Lojistik & Depo', lokasyon: 'Merkez Lojistik Deposu', talep: 2820, sla: 94, durum: 'Yoğun' },
      { kod: 'IDR-106', kurum: 'İş Sağlığı ve Güvenliği (İSG) Periyodik Denetimleri', kategori: 'Güvenlik & İSG', lokasyon: 'Tüm Merkez & İştirakler', talep: 504, sla: 93, durum: 'Planlı Kontrol' },
      { kod: 'TEK-201', kurum: 'Elektrik, HVAC & Enerji Verimliliği Bakımı', kategori: 'Teknik İşler', lokasyon: '114 YEDAM & Kampüsler', talep: 1640, sla: 97, durum: 'Aktif' },
      { kod: 'TEK-202', kurum: 'İnşaat, Tadilat ve Yeni YEDAM Kurulumları', kategori: 'Teknik İşler', lokasyon: 'Türkiye Geneli', talep: 384, sla: 92, durum: 'Devam Ediyor' },
    ];

    const itRows: GenericReportRow[] = rawOps.map((o) => ({
      id: o.kod,
      rowType: 'gm',
      kod: o.kod,
      kurum: o.kurum,
      kategori: o.kategori,
      lokasyon: o.lokasyon,
      aylikTalep: rndPeriod(o.talep, `${o.kod}_t`, 20),
      tamamlanmaOrani: Math.min(100, rnd(o.sla, `${o.kod}_s`, 85)),
      durum: o.durum,
    }));

    const totalTalep = itRows.reduce((s, r) => s + Number(r.aylikTalep || 0), 0);
    const avgSla =
      itRows.reduce((s, r) => s + Number(r.tamamlanmaOrani || 0), 0) / Math.max(1, itRows.length);

    const cats = Array.from(new Set(rawOps.map((o) => o.kategori)));
    const groupBars = cats
      .map((cat) => {
        const list = itRows.filter((r) => r.kategori === cat);
        return {
          label: cat,
          value: list.reduce((s, r) => s + Number(r.aylikTalep || 0), 0),
          sub: `${list.length} hizmet kalemi`,
        };
      })
      .sort((a, b) => b.value - a.value);

    return {
      rows: itRows,
      kpis: [
        {
          label: 'Dönem İş Emri & Talep',
          value: totalTalep.toLocaleString('tr-TR'),
          sub: `${periodOption.label} · 8 ana hizmet alanı`,
          tone: 'emerald',
        },
        {
          label: 'Ortalama SLA Başarısı',
          value: `%${avgSla.toFixed(1)}`,
          sub: 'Zamanında tamamlanan operasyon oranı',
        },
        {
          label: 'Aktif Araç & Depo Hacmi',
          value: `${rnd(68, 'arac', 42)} Araç`,
          sub: `${rnd(4, 'depo', 2)} ana lojistik deposu · 81 ile sevkiyat`,
        },
        {
          label: 'İSG & Enerji Uyumu',
          value: `%${rnd(97, 'isg', 90)}`,
          sub: 'Sıfır kritik arıza · periyodik kontrol',
        },
      ],
      groupChartTitle: 'Operasyon Kategorilerine Göre İş Emri Dağılımı',
      groupBars,
      topChartTitle: 'Talep Yoğunluğuna Göre İdari & Teknik Hizmetler',
      topMetricKey: 'aylikTalep',
      topLabelKey: 'kurum',
      secondarySectionTitle: 'İdari & Teknik Birim Özeti',
      secondaryHighlights: groupBars.map((b) => ({
        label: b.label,
        value: b.value.toLocaleString('tr-TR'),
        detail: `${b.sub} · %${Math.round((b.value / Math.max(1, totalTalep)) * 100)} pay`,
        pct: Math.round((b.value / Math.max(1, totalTalep)) * 100),
        barBg: 'bg-slate-700',
      })),
    };
  }

  // =========================================================================
  // 9B. BAĞIŞ VE SPONSORLUK (GENEL ÖZET + 3 ALT RAPOR)
  // =========================================================================
  if (scope === 'bagis_sponsorluk') {
    const monthly = getMonthlyDonationSeries();
    const channels = getDonationChannels();
    const sponsors = getSponsorshipPortfolio();
    const campaigns = getDonationCampaigns();
    const totals = getBagisNationalTotals();

    // ALT RAPOR 0: SMS BAĞIŞLARI (2423) RAPORU
    if (subReport === 'sms_bagis_raporu') {
      const smsKeywords = getSmsKeywordCampaigns();
      const smsOperators = getSmsOperatorStats();
      const monthlySms = getMonthlySmsSeries();

      const smsRows: GenericReportRow[] = smsKeywords.map((kw) => {
        const scaledSms = Math.max(500, Math.round(kw.gonderilenSms * pFactor));
        const scaledTL = scaledSms * kw.birimTutarTL;
        return {
          id: kw.id,
          rowType: 'gm',
          anahtarKelime: `${kw.anahtarKelime} → ${kw.kisaKod}`,
          kurum: kw.aciklama,
          birimTutarTL: kw.birimTutarTL,
          gonderilenSms: scaledSms,
          tekilNumara: Math.max(200, Math.round(kw.tekilNumara * pFactor)),
          aboneSayisi: Math.max(100, Math.round(kw.aboneSayisi * pFactor)),
          basariliTahsilatOrani: kw.basariliTahsilatOrani,
          toplamTutarTL: scaledTL,
          yillikArtis: kw.yillikArtis,
        };
      });

      const sumSms = smsRows.reduce((s, r) => s + Number(r.gonderilenSms || 0), 0);
      const sumTL = smsRows.reduce((s, r) => s + Number(r.toplamTutarTL || 0), 0);
      const sumSub = smsRows.reduce((s, r) => s + Number(r.aboneSayisi || 0), 0);
      const avgUnitTL = Math.round(sumTL / Math.max(1, sumSms));

      const operatorBars = smsOperators.map((op) => {
        const opSms = Math.round(op.gonderilenSms * pFactor);
        const opTL = Math.round(op.toplamTutarTL * pFactor);
        return {
          label: op.operator,
          value: opSms,
          sub: `${formatCurrencyTL(opTL)} · %${op.payOrani} pay · Tahsilat %${op.tahsilatOrani}`,
        };
      });

      const monthCount = Math.max(1, Math.min(12, Math.round(12 * pFactor)));
      const activeSmsMonths = monthlySms.slice(0, monthCount);
      const maxMonthSms = Math.max(...activeSmsMonths.map((m) => m.gonderilenSms), 1);

      return {
        rows: smsRows,
        kpis: [
          {
            label: 'Gönderilen Toplam SMS (2423)',
            value: sumSms.toLocaleString('tr-TR'),
            sub: `${periodOption.label} · 2025'e göre +%${totals.smsYillikArtis}`,
            tone: 'emerald',
          },
          {
            label: 'SMS Toplam TL Karşılığı',
            value: formatCurrencyTL(sumTL),
            sub: `SMS başına ortalama ₺${avgUnitTL}`,
          },
          {
            label: 'Başarılı Tahsilat Oranı',
            value: `%${totals.smsBasariOrani}`,
            sub: '3 GSM operatörü ortalama tahsilat',
          },
          {
            label: 'Aylık Düzenli SMS Abonesi',
            value: sumSub.toLocaleString('tr-TR'),
            sub: '2423 düzenli bağış talimatı',
          },
        ],
        groupChartTitle: 'GSM Operatörlerine Göre Gönderilen SMS Adedi',
        groupBars: operatorBars,
        topChartTitle: 'Anahtar Kelimelere Göre Toplam SMS Geliri (₺)',
        topMetricKey: 'toplamTutarTL',
        topLabelKey: 'anahtarKelime',
        secondarySectionTitle: 'Aylık 2423 SMS Gönderim & TL Özeti',
        secondaryHighlights: activeSmsMonths.slice(0, 6).map((m) => ({
          label: `${m.month} 2026`,
          value: formatCurrencyTL(m.toplamTutarTL),
          detail: `${m.gonderilenSms.toLocaleString('tr-TR')} SMS · ${m.aboneSms.toLocaleString('tr-TR')} abone`,
          pct: Math.round((m.gonderilenSms / maxMonthSms) * 100),
          barBg: 'bg-teal-600',
        })),
      };
    }

    // ALT RAPOR 1: İL BAZLI BAĞIŞ RAPORU (81 İl + KKTC, bölge filtreli)
    if (subReport === 'il_bagis_raporu') {
      const provRows: GenericReportRow[] = filteredProvinces.map((p) => {
        const st = getBagisStatsForProvince(p);
        const scaledTotal = Number((st.toplamBagisM * pFactor).toFixed(2));
        const scaledBireysel = Number((st.bireyselM * pFactor).toFixed(2));
        const scaledKurumsal = Number((st.kurumsalM * pFactor).toFixed(2));
        const scaledSponsor = Number((st.sponsorlukM * pFactor).toFixed(2));
        const scaledDonors = Math.max(25, Math.round(st.bagisciSayisi * pFactor));
        const scaledSms = Math.max(40, Math.round(st.smsAdedi * pFactor));
        const scaledSmsTL = Math.round((st.smsTutarTL * pFactor) / 50) * 50;
        return {
          id: p.id,
          rowType: 'province',
          provinceRef: p,
          plate: p.plate ? String(p.plate).padStart(2, '0') : 'KKTC',
          name: p.name,
          region: p.region,
          toplamBagisM: scaledTotal,
          bireyselM: scaledBireysel,
          kurumsalM: scaledKurumsal,
          sponsorlukM: scaledSponsor,
          smsAdedi: scaledSms,
          smsTutarTL: scaledSmsTL,
          bagisciSayisi: scaledDonors,
          yillikArtis: st.yillikArtis,
        };
      });

      const sumTotalM = Number(provRows.reduce((s, r) => s + Number(r.toplamBagisM || 0), 0).toFixed(1));
      const sumSponsorM = Number(provRows.reduce((s, r) => s + Number(r.sponsorlukM || 0), 0).toFixed(1));
      const sumDonors = provRows.reduce((s, r) => s + Number(r.bagisciSayisi || 0), 0);
      const avgGrowth =
        provRows.reduce((s, r) => s + Number(r.yillikArtis || 0), 0) / Math.max(1, provRows.length);

      const regionBars = TURKEY_REGIONS.map((reg) => {
        const list = provRows.filter((r) => r.region === reg);
        const valM = Number(list.reduce((s, r) => s + Number(r.toplamBagisM || 0), 0).toFixed(1));
        return {
          label: reg,
          value: Math.round(valM * 10) / 10,
          sub: `${list.length} il · ${formatMillionsTL(valM)}`,
        };
      })
        .filter((b) => b.value > 0)
        .sort((a, b) => b.value - a.value);

      return {
        rows: provRows,
        kpis: [
          {
            label: 'Seçili Bölge Toplam Bağış',
            value: formatMillionsTL(sumTotalM),
            sub: `${periodOption.label} · ${provRows.length} il`,
            tone: 'emerald',
          },
          {
            label: 'Toplam Bağışçı Sayısı',
            value: sumDonors.toLocaleString('tr-TR'),
            sub: 'Bireysel ve kurumsal tekil bağışçı',
          },
          {
            label: 'Sponsorluk Payı',
            value: formatMillionsTL(sumSponsorM),
            sub: `Toplam içinde %${Math.round((sumSponsorM / Math.max(0.1, sumTotalM)) * 100)}`,
          },
          {
            label: 'Ortalama Yıllık Artış',
            value: `+%${avgGrowth.toFixed(1)}`,
            sub: 'Bir önceki yılın aynı dönemine göre',
          },
        ],
        groupChartTitle: 'Bölgelere Göre Bağış ve Sponsorluk Hacmi (Milyon ₺)',
        groupBars: regionBars,
        topChartTitle: 'En Yüksek Bağış Toplayan İlk 10 İl (Milyon ₺)',
        topMetricKey: 'toplamBagisM',
        topLabelKey: 'name',
        secondarySectionTitle: 'Bölgesel Bağış Dağılım Özeti',
        secondaryHighlights: regionBars.slice(0, 6).map((b) => ({
          label: b.label,
          value: formatMillionsTL(b.value),
          detail: `${b.sub} · %${Math.round((b.value / Math.max(0.1, sumTotalM)) * 100)} pay`,
          pct: Math.round((b.value / Math.max(0.1, sumTotalM)) * 100),
          barBg: 'bg-amber-600',
        })),
      };
    }

    // ALT RAPOR 2: SPONSORLUK PORTFÖYÜ RAPORU
    if (subReport === 'sponsorluk_raporu') {
      const spRows: GenericReportRow[] = sponsors.map((sp) => ({
        id: sp.id,
        rowType: 'gm',
        kod: sp.kod,
        kurum: sp.kurumAdi,
        kategori: sp.sektor,
        paketTuru: sp.paketTuru,
        destekAlani: sp.destekAlani,
        tutarM: Number((sp.tutarM * pFactor).toFixed(1)),
        gerceklesmeOrani: sp.gerceklesmeOrani,
        durum: sp.durum,
      }));

      const totalSpM = Number(spRows.reduce((s, r) => s + Number(r.tutarM || 0), 0).toFixed(1));
      const aktifCount = spRows.filter((r) => r.durum === 'Aktif').length;
      const avgGerc =
        spRows.reduce((s, r) => s + Number(r.gerceklesmeOrani || 0), 0) / Math.max(1, spRows.length);

      const paketOrder = ['Ana Sponsor', 'Platin Sponsor', 'Altın Sponsor', 'Etkinlik Sponsoru'];
      const paketBars = paketOrder
        .map((pkt) => {
          const list = spRows.filter((r) => r.paketTuru === pkt);
          const val = Number(list.reduce((s, r) => s + Number(r.tutarM || 0), 0).toFixed(1));
          return {
            label: pkt,
            value: val,
            sub: `${list.length} kurum · ${formatMillionsTL(val)}`,
          };
        })
        .filter((b) => b.value > 0);

      return {
        rows: spRows,
        kpis: [
          {
            label: 'Toplam Sponsorluk Hacmi',
            value: formatMillionsTL(totalSpM),
            sub: `${periodOption.label} · ${spRows.length} sözleşme`,
            tone: 'emerald',
          },
          {
            label: 'Aktif Sponsor Kurum',
            value: `${aktifCount} / ${spRows.length}`,
            sub: 'Devam eden kurumsal işbirliği',
          },
          {
            label: 'Ortalama Gerçekleşme',
            value: `%${avgGerc.toFixed(1)}`,
            sub: 'Tahsilat ve taahhüt uyumu',
          },
          {
            label: 'Ana & Platin Payı',
            value: `%${Math.round(
              ((paketBars.slice(0, 2).reduce((s, b) => s + b.value, 0)) / Math.max(0.1, totalSpM)) * 100
            )}`,
            sub: 'Stratejik üst paket yoğunluğu',
          },
        ],
        groupChartTitle: 'Sponsorluk Paketlerine Göre Gelir Dağılımı (Milyon ₺)',
        groupBars: paketBars,
        topChartTitle: 'En Yüksek Katkı Sağlayan Sponsor Kurumlar (Milyon ₺)',
        topMetricKey: 'tutarM',
        topLabelKey: 'kurum',
        secondarySectionTitle: 'Sponsorluk Paket Özeti',
        secondaryHighlights: paketBars.map((b) => ({
          label: b.label,
          value: formatMillionsTL(b.value),
          detail: b.sub,
          pct: Math.round((b.value / Math.max(0.1, totalSpM)) * 100),
          barBg: 'bg-amber-600',
        })),
      };
    }

    // ALT RAPOR 3: KAMPANYA & KANALLAR RAPORU
    if (subReport === 'kampanya_kanal_raporu') {
      const cmpRows: GenericReportRow[] = campaigns.map((cmp) => {
        const scaledToplanan = Number((cmp.toplananM * pFactor).toFixed(1));
        const scaledHedef = Number((cmp.hedefM * pFactor).toFixed(1));
        return {
          id: cmp.id,
          rowType: 'gm',
          kod: cmp.kod,
          kurum: cmp.ad,
          kategori: cmp.kategori,
          hedefM: scaledHedef,
          toplananM: scaledToplanan,
          bagisciSayisi: Math.round(cmp.bagisciSayisi * pFactor),
          gerceklesmeOrani: cmp.gerceklesmeOrani,
          durum: cmp.durum,
        };
      });

      const sumToplanan = Number(cmpRows.reduce((s, r) => s + Number(r.toplananM || 0), 0).toFixed(1));
      const sumHedef = Number(cmpRows.reduce((s, r) => s + Number(r.hedefM || 0), 0).toFixed(1));
      const sumBagisci = cmpRows.reduce((s, r) => s + Number(r.bagisciSayisi || 0), 0);

      const channelBars = channels.map((ch) => ({
        label: ch.name,
        value: Number((ch.tutarM * pFactor).toFixed(1)),
        sub: `%${ch.payOrani} pay · +%${ch.yillikArtis}`,
      }));

      return {
        rows: cmpRows,
        kpis: [
          {
            label: 'Kampanyalarda Toplanan',
            value: formatMillionsTL(sumToplanan),
            sub: `${periodOption.label} · ${cmpRows.length} fon kampanyası`,
            tone: 'emerald',
          },
          {
            label: 'Toplam Hedef Bütçe',
            value: formatMillionsTL(sumHedef),
            sub: `Gerçekleşme %${Math.round((sumToplanan / Math.max(0.1, sumHedef)) * 100)}`,
          },
          {
            label: 'Kampanya Bağışçısı',
            value: sumBagisci.toLocaleString('tr-TR'),
            sub: 'Dijital, SMS, havale ve saha',
          },
          {
            label: 'Hedefi Aşan Kampanya',
            value: `${cmpRows.filter((r) => Number(r.gerceklesmeOrani || 0) >= 100).length} / ${cmpRows.length}`,
            sub: 'Yüksek toplumsal katılım',
          },
        ],
        groupChartTitle: 'Bağış Kanallarına Göre Gelir Dağılımı (Milyon ₺)',
        groupBars: channelBars,
        topChartTitle: 'Kampanyalara Göre Toplanan Bağış Hacmi (Milyon ₺)',
        topMetricKey: 'toplananM',
        topLabelKey: 'kurum',
        secondarySectionTitle: 'Bağış Kanalları Performans Özeti',
        secondaryHighlights: channels.map((ch) => ({
          label: ch.name,
          value: formatMillionsTL(Number((ch.tutarM * pFactor).toFixed(1))),
          detail: `${ch.bagisciSayisi.toLocaleString('tr-TR')} bağışçı · +%${ch.yillikArtis} yıllık`,
          pct: Math.min(100, Math.round(ch.payOrani * 3)),
          barBg: 'bg-emerald-600',
        })),
      };
    }

    // DEFAULT: BAĞIŞ GRAFİĞİ & GENEL ÖZET (12 Aylık Bağış Grafiği Verileri)
    const monthCount = Math.max(1, Math.min(12, Math.round(12 * pFactor)));
    const activeMonths = monthly.slice(0, monthCount);

    const monthRows: GenericReportRow[] = activeMonths.map((m, idx) => {
      const growth = Number((((m.toplamM - m.oncekiYilM) / Math.max(0.1, m.oncekiYilM)) * 100).toFixed(1));
      return {
        id: `bagis_ay_${idx + 1}`,
        rowType: 'gm',
        kurum: `${m.month} 2026`,
        bireyselM: m.bireyselM,
        kurumsalM: m.kurumsalM,
        sponsorlukM: m.sponsorlukM,
        toplamBagisM: m.toplamM,
        bagisciSayisi: m.bagisciSayisi,
        yillikArtis: growth,
      };
    });

    const periodTotalM = Number(activeMonths.reduce((s, m) => s + m.toplamM, 0).toFixed(1));
    const periodPrevM = Number(activeMonths.reduce((s, m) => s + m.oncekiYilM, 0).toFixed(1));
    const periodSponsorM = Number(activeMonths.reduce((s, m) => s + m.sponsorlukM, 0).toFixed(1));
    const periodDonors = activeMonths.reduce((s, m) => s + m.bagisciSayisi, 0);
    const periodGrowth = Number((((periodTotalM - periodPrevM) / Math.max(0.1, periodPrevM)) * 100).toFixed(1));

    return {
      rows: monthRows,
      kpis: [
        {
          label: 'Dönem Toplam Bağış & Sponsorluk',
          value: formatMillionsTL(periodTotalM),
          sub: `${periodOption.label} · 2025'e göre +%${periodGrowth}`,
          tone: 'emerald',
        },
        {
          label: 'Kurumsal Sponsorluk Hacmi',
          value: formatMillionsTL(periodSponsorM),
          sub: `${totals.aktifSponsorSayisi} aktif stratejik sponsor`,
        },
        {
          label: 'Dönem Bağışçı Hareketi',
          value: periodDonors.toLocaleString('tr-TR'),
          sub: `${totals.duzenliBagisci.toLocaleString('tr-TR')} düzenli bağışçı`,
        },
        {
          label: 'Yıllık Hedef Gerçekleşme',
          value: `%${totals.hedefOrani}`,
          sub: `Yıllık hedef: ${formatMillionsTL(totals.hedefM)}`,
        },
      ],
      groupChartTitle: 'Bağış Kanallarına Göre Gelir Dağılımı (Milyon ₺)',
      groupBars: channels.map((ch) => ({
        label: ch.name,
        value: Number((ch.tutarM * pFactor).toFixed(1)),
        sub: `%${ch.payOrani} pay · ${ch.bagisciSayisi.toLocaleString('tr-TR')} bağışçı`,
      })),
      topChartTitle: 'Aylık Bağış ve Sponsorluk Grafiği (Milyon ₺)',
      topMetricKey: 'toplamBagisM',
      topLabelKey: 'kurum',
      secondarySectionTitle: 'Bağış Gelir Bileşimi & Öne Çıkanlar',
      secondaryHighlights: [
        {
          label: 'Bireysel Bağışlar',
          value: formatMillionsTL(Number(activeMonths.reduce((s, m) => s + m.bireyselM, 0).toFixed(1))),
          detail: 'Online platform, SMS 2423, Zekat/Fitre ve düzenli bağışçılar',
          pct: Math.round((activeMonths.reduce((s, m) => s + m.bireyselM, 0) / Math.max(0.1, periodTotalM)) * 100),
          barBg: 'bg-emerald-600',
        },
        {
          label: 'Kurumsal Bağış & Şartlı Fon',
          value: formatMillionsTL(Number(activeMonths.reduce((s, m) => s + m.kurumsalM, 0).toFixed(1))),
          detail: 'Kurumsal havale/EFT, şirket destekleri ve şartlı bağışlar',
          pct: Math.round((activeMonths.reduce((s, m) => s + m.kurumsalM, 0) / Math.max(0.1, periodTotalM)) * 100),
          barBg: 'bg-sky-600',
        },
        {
          label: 'Kurumsal Sponsorluklar',
          value: formatMillionsTL(periodSponsorM),
          detail: `${totals.aktifSponsorSayisi} aktif ana, platin ve etkinlik sponsorluğu`,
          pct: Math.round((periodSponsorM / Math.max(0.1, periodTotalM)) * 100),
          barBg: 'bg-amber-500',
        },
      ],
    };
  }

  // =========================================================================
  // 10. YEŞİLAY DANIŞMANLIK VE PAZARLAMA A.Ş.
  // =========================================================================
  if (scope === 'danismanlik_pazarlama') {
    const comp = COMPANIES_DATA.danismanlik_pazarlama;
    const dpRows: GenericReportRow[] = [
      {
        id: 'dp_market',
        rowType: 'gm',
        kurum: 'Yeşilay Market & E-Ticaret Platformu',
        kategori: 'Perakende & E-Ticaret',
        personel: rnd(34, 'dp_m', 20),
        hacimMilyon: Number((rndPeriod(64, 'dp_mc', 8) * 1.0).toFixed(1)),
        ilerleme: rnd(96, 'dp_mp', 80),
        durum: 'Aktif · Büyümede',
      },
      {
        id: 'dp_club',
        rowType: 'gm',
        kurum: 'YSLY Club Lisanslı Tekstil & Koleksiyon',
        kategori: 'Marka & Lisanslı Ürün',
        personel: rnd(24, 'dp_c', 14),
        hacimMilyon: Number((rndPeriod(32, 'dp_cc', 4) * 1.0).toFixed(1)),
        ilerleme: rnd(88, 'dp_cp', 70),
        durum: 'Üretim & Satışta',
      },
      {
        id: 'dp_cafe',
        rowType: 'gm',
        kurum: 'Cafe 1920 Konsept Şubeleri',
        kategori: 'Yiyecek & İçecek İşletmesi',
        personel: rnd(26, 'dp_f', 16),
        hacimMilyon: Number((rndPeriod(24, 'dp_fc', 3) * 1.0).toFixed(1)),
        ilerleme: rnd(92, 'dp_fp', 75),
        durum: 'Aktif · 6 Şube',
      },
      {
        id: 'dp_kurumsal',
        rowType: 'gm',
        kurum: 'Kurumsal Bağımlılık Önleme Danışmanlığı',
        kategori: 'B2B Kurumsal Danışmanlık',
        personel: rnd(28, 'dp_k', 16),
        hacimMilyon: Number((rndPeriod(28, 'dp_kc', 4) * 1.0).toFixed(1)),
        ilerleme: rnd(84, 'dp_kp', 68),
        durum: '45 Sanayi Kuruluşu',
      },
    ];

    const totalCiro = dpRows.reduce((s, r) => s + Number(r.hacimMilyon || 0), 0);
    const totalPers = dpRows.reduce((s, r) => s + Number(r.personel || 0), 0);

    return {
      rows: dpRows,
      kpis: [
        {
          label: 'Dönem Ciro Hacmi',
          value: `${totalCiro.toLocaleString('tr-TR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} M ₺`,
          sub: `${periodOption.label} · Gelir cemiyete aktarılır`,
          tone: 'emerald',
        },
        {
          label: 'Toplam Kadro',
          value: totalPers.toLocaleString('tr-TR'),
          sub: `Kuruluş ${comp.foundedYear} · 4 iş birimi`,
        },
        {
          label: 'Aktif Ticari Proje',
          value: rnd(comp.aktifProjeler, 'dp_prj', 8).toLocaleString('tr-TR'),
          sub: 'B2B Market, Cafe 1920, YSLY Club',
        },
        {
          label: 'Ortalama Hedef Gerç.',
          value: `%${(
            dpRows.reduce((s, r) => s + Number(r.ilerleme || 0), 0) / dpRows.length
          ).toFixed(1)}`,
          sub: 'Yıllık ticari performans ortalaması',
        },
      ],
      groupChartTitle: 'İş Birimlerine Göre Ciro Dağılımı (Milyon ₺)',
      groupBars: dpRows
        .map((r) => ({
          label: String(r.kurum),
          value: Math.round(Number(r.hacimMilyon || 0)),
          sub: `${r.personel} personel · %${r.ilerleme} hedef`,
        }))
        .sort((a, b) => b.value - a.value),
      topChartTitle: 'İş Birimi Ciro Performansı (Milyon ₺)',
      topMetricKey: 'hacimMilyon',
      topLabelKey: 'kurum',
      secondarySectionTitle: 'Stratejik Projeler Özeti',
      secondaryHighlights: comp.projeler.map((p) => ({
        label: p.name,
        value: `%${p.progress}`,
        detail: `${p.status} · ${p.desc}`,
        pct: p.progress,
        barBg: 'bg-violet-600',
      })),
    };
  }

  // =========================================================================
  // 11. YEŞİLAY SPOR A.Ş.
  // =========================================================================
  if (scope === 'spor_as') {
    const comp = COMPANIES_DATA.spor_as;
    const sporRows: GenericReportRow[] = [
      {
        id: 'sp_bisiklet',
        rowType: 'gm',
        kurum: '12. Uluslararası Yeşilay Bisiklet Turu (81 İl)',
        kategori: 'Uluslararası Organizasyon',
        katilimci: rndPeriod(60000, 'sp_b', 6000),
        tesisSayisi: 81,
        ilerleme: rnd(92, 'sp_bp', 75),
        durum: 'Eş Zamanlı 81 İl',
      },
      {
        id: 'sp_kulup',
        rowType: 'gm',
        kurum: 'Yeşilay Spor Kulüpleri & Lisanslı Sporcular',
        kategori: 'Amatör & Profesyonel Branşlar',
        katilimci: rnd(1420, 'sp_k', 800),
        tesisSayisi: rnd(18, 'sp_kt', 12),
        ilerleme: rnd(95, 'sp_kp', 80),
        durum: 'Aktif Sezon',
      },
      {
        id: 'sp_okculuk',
        rowType: 'gm',
        kurum: 'Yeşilay Spor Akademisi & Geleneksel Okçuluk',
        kategori: 'Gençlik Spor Akademisi',
        katilimci: rndPeriod(4850, 'sp_o', 450),
        tesisSayisi: 14,
        ilerleme: rnd(94, 'sp_op', 78),
        durum: 'Aktif · 14 Merkez',
      },
      {
        id: 'sp_maraton',
        rowType: 'gm',
        kurum: 'Adım Adım Bağımsızlığa Maraton & Doğa Yürüyüşleri',
        kategori: 'Kitlesel Farkındalık',
        katilimci: rndPeriod(18400, 'sp_m', 1800),
        tesisSayisi: 24,
        ilerleme: rnd(81, 'sp_mp', 65),
        durum: 'Takvimde Aktif',
      },
      {
        id: 'sp_tesis',
        rowType: 'gm',
        kurum: 'Spor Tesisleri & Saha İşletmeleri',
        kategori: 'Tesis Yönetimi',
        katilimci: rndPeriod(24600, 'sp_t', 2200),
        tesisSayisi: rnd(18, 'sp_ts', 12),
        ilerleme: rnd(90, 'sp_tp', 75),
        durum: 'Tam Kapasite',
      },
    ];

    const totalKat = sporRows.reduce((s, r) => s + Number(r.katilimci || 0), 0);

    return {
      rows: sporRows,
      kpis: [
        {
          label: 'Toplam Sporcu & Katılımcı',
          value: totalKat.toLocaleString('tr-TR'),
          sub: `${periodOption.label} · 81 ilde spor hareketi`,
          tone: 'emerald',
        },
        {
          label: 'Aktif Spor Tesisi',
          value: rnd(18, 'sp_fac', 12).toLocaleString('tr-TR'),
          sub: `${rnd(comp.personelSayisi, 'sp_per', 50)} personel & antrenör`,
        },
        {
          label: 'Yıllık Ciro / Bütçe',
          value: comp.ciro,
          sub: `Kuruluş ${comp.foundedYear} · ${comp.aktifProjeler} aktif proje`,
        },
        {
          label: 'Organizasyon Başarısı',
          value: `%${(
            sporRows.reduce((s, r) => s + Number(r.ilerleme || 0), 0) / sporRows.length
          ).toFixed(1)}`,
          sub: 'Planlanan etkinlik gerçekleşme oranı',
        },
      ],
      groupChartTitle: 'Programlara Göre Sporcu & Katılımcı Dağılımı',
      groupBars: sporRows
        .map((r) => ({
          label: String(r.kurum),
          value: Number(r.katilimci || 0),
          sub: `${r.kategori} · %${r.ilerleme}`,
        }))
        .sort((a, b) => b.value - a.value),
      topChartTitle: 'Katılımcı Hacmine Göre Spor Programları',
      topMetricKey: 'katilimci',
      topLabelKey: 'kurum',
      secondarySectionTitle: 'Yeşilay Spor A.Ş. Departman Kadrosu',
      secondaryHighlights: comp.departmanlar.map((d, idx) => ({
        label: d.name,
        value: `${rnd(d.count, `spd_${idx}`, 10)} Kişi`,
        detail: 'Aktif uzman & koordinatör kadrosu',
        pct: Math.round((d.count / comp.personelSayisi) * 100),
        barBg: 'bg-sky-600',
      })),
    };
  }

  // =========================================================================
  // 12. YEŞİLAY TEKNOLOJİ A.Ş.
  // =========================================================================
  if (scope === 'teknoloji_as') {
    const comp = COMPANIES_DATA.teknoloji_as;
    const tekRows: GenericReportRow[] = [
      {
        id: 'tk_yedam360',
        rowType: 'gm',
        kurum: 'YEDAM 360 Klinik Vaka Takip Platformu',
        kategori: 'Sağlık Bilişimi & KVKK',
        aktifKullanici: rnd(4850, 'tk_y', 2500),
        personel: rnd(22, 'tk_yp', 14),
        ilerleme: 100,
        durum: 'Canlıda · 114 Merkez',
      },
      {
        id: 'tk_superapp',
        rowType: 'gm',
        kurum: 'Yeşilay Mobil Süper App (Bırakabilirsin)',
        kategori: 'Mobil Uygulama',
        aktifKullanici: rnd(1240000, 'tk_m', 750000),
        personel: rnd(18, 'tk_mp', 12),
        ilerleme: rnd(92, 'tk_mi', 82),
        durum: 'Sürüm 2.4 · Aktif',
      },
      {
        id: 'tk_ai',
        rowType: 'gm',
        kurum: 'Bağımlılık Riski Erken Teşhis AI Motoru',
        kategori: 'Yapay Zeka & Veri Bilimi',
        aktifKullanici: rndPeriod(64200, 'tk_a', 6000),
        personel: rnd(16, 'tk_ap', 10),
        ilerleme: rnd(74, 'tk_ai', 58),
        durum: 'Pilot Testte',
      },
      {
        id: 'tk_bis',
        rowType: 'gm',
        kurum: 'Yeşilay Bilgi Yönetim Sistemi (BİS) & BI',
        kategori: 'Kurumsal Veri Platformu',
        aktifKullanici: rnd(1860, 'tk_b', 1100),
        personel: rnd(13, 'tk_bp', 8),
        ilerleme: rnd(96, 'tk_bi', 85),
        durum: 'Canlıda · TLS 1.3',
      },
    ];

    const totalUsers = tekRows.reduce((s, r) => s + Number(r.aktifKullanici || 0), 0);
    const totalEng = tekRows.reduce((s, r) => s + Number(r.personel || 0), 0);

    return {
      rows: tekRows,
      kpis: [
        {
          label: 'Dijital Platform Kullanıcısı',
          value: totalUsers.toLocaleString('tr-TR'),
          sub: 'Mobil Süper App, YEDAM 360 ve BİS',
          tone: 'emerald',
        },
        {
          label: 'Mühendislik & Ar-Ge Kadrosu',
          value: totalEng.toLocaleString('tr-TR'),
          sub: `Kuruluş ${comp.foundedYear} · 4 teknoloji ekibi`,
        },
        {
          label: 'Yıllık Teknoloji Bütçesi',
          value: comp.ciro,
          sub: `${rnd(comp.aktifProjeler, 'tk_prj', 10)} aktif dijital dönüşüm projesi`,
        },
        {
          label: 'Sistem Uptime & Güvenlik',
          value: '%99,96',
          sub: 'ISO 27001 · KVKK tam uyumlu altyapı',
        },
      ],
      groupChartTitle: 'Mühendislik Departmanlarına Göre Kadro Dağılımı',
      groupBars: comp.departmanlar.map((d, idx) => ({
        label: d.name,
        value: rnd(d.count, `tkd_${idx}`, 8),
        sub: `%${Math.round((d.count / comp.personelSayisi) * 100)} kadro payı`,
      })),
      topChartTitle: 'Tamamlanma Oranına Göre Dijital Projeler (%)',
      topMetricKey: 'ilerleme',
      topLabelKey: 'kurum',
      secondarySectionTitle: 'Teknoloji Portföyü & Altyapı Göstergeleri',
      secondaryHighlights: tekRows.map((r) => ({
        label: String(r.kurum),
        value: `%${r.ilerleme}`,
        detail: `${r.durum} · ${Number(r.aktifKullanici || 0).toLocaleString('tr-TR')} kullanıcı`,
        pct: Number(r.ilerleme || 0),
        barBg: 'bg-emerald-600',
      })),
    };
  }

  // =========================================================================
  // 13–17. PROVINCE-BASED SCOPES: konsolide | sube | yedam | genc_yesilay | tasinmaz
  // =========================================================================
  const rows: GenericReportRow[] = filteredProvinces.map((prov) => {
    const y = getYedamStatsForProvince(prov, period);
    const g = getGencYesilayForProvince(prov.id);
    const distCount = (PROVINCE_DISTRICTS_MAP[prov.id] || ['Merkez']).length;
    const isDistrictMode = districtFilter !== 'all' && selectedProvince?.id === prov.id;

    const subeCount = isDistrictMode ? 1 : prov.subeCount;
    const yedamCount = isDistrictMode ? (prov.yedamCount > 0 ? 1 : 0) : prov.yedamCount;
    const rehapCount = isDistrictMode ? (prov.rehapCount > 0 ? 1 : 0) : prov.rehapCount;
    const genclikCount = isDistrictMode ? (prov.genclikCount > 0 ? 1 : 0) : prov.genclikCount;
    const kampCount = isDistrictMode ? ((prov.kampCount || 0) > 0 ? 1 : 0) : (prov.kampCount || 0);
    const tasinmazCount = isDistrictMode ? Math.max(1, Math.round(prov.tasinmazCount / distCount)) : prov.tasinmazCount;
    const totalUnits = subeCount + yedamCount + rehapCount + genclikCount + kampCount + tasinmazCount;
    const ilkKezPct =
      y.toplamDanisan > 0 ? Number(((y.ilkKezBasvuran / y.toplamDanisan) * 100).toFixed(1)) : 0;

    // Derived realistic property & branch figures
    const mulkiyetCount = Math.round(tasinmazCount * 0.42);
    const tahsisCount = Math.round(tasinmazCount * 0.36);
    const kiralikCount = Math.max(0, tasinmazCount - mulkiyetCount - tahsisCount);
    const kapaliAlanM2 = tasinmazCount * rnd(310 + (prov.plate % 7) * 35, `m2_${prov.id}`, 180);
    const aktifGonullu = isDistrictMode ? Math.round(rnd(prov.subeCount * 680 + g.aktifGenc, `gn_${prov.id}`, 180) / distCount) : rnd(prov.subeCount * 680 + g.aktifGenc, `gn_${prov.id}`, 180);
    const yillikEtkinlik = isDistrictMode ? Math.round(rndPeriod(prov.subeCount * 42 + 12, `et_${prov.id}`, 4) / distCount) : rndPeriod(prov.subeCount * 42 + 12, `et_${prov.id}`, 4);

    return {
      id: prov.id,
      rowType: 'province',
      provinceRef: prov,
      plate: prov.plate,
      name: prov.name,
      region: prov.region,
      subeCount: prov.subeCount,
      yedamCount: prov.yedamCount,
      rehapCount: prov.rehapCount,
      genclikCount: prov.genclikCount,
      kampCount: prov.kampCount || 0,
      tasinmazCount: prov.tasinmazCount,
      totalUnits,
      aktifGonullu,
      yillikEtkinlik,
      mulkiyetCount,
      tahsisCount,
      kiralikCount,
      kapaliAlanM2,
      toplamDanisan: y.toplamDanisan,
      ilkKezBasvuran: y.ilkKezBasvuran,
      ilkKezOrani: ilkKezPct,
      toplamGorusme: y.operasyon.toplamGorusmeSayisi,
      gunlukOrt: y.operasyon.psikologGunlukOrtDanisan,
      tutun: y.bagimliliklar.tutun.toplam,
      alkol: y.bagimliliklar.alkol.toplam,
      madde: y.bagimliliklar.madde.toplam,
      kumar: y.bagimliliklar.kumar.toplam,
      internet: y.bagimliliklar.internet.toplam,
      uniCount: g.uniCount,
      liseCount: g.liseCount,
      gencTotal: g.total,
      aktifGenc: g.aktifGenc,
      akranEgitmeni: g.akranEgitmeni,
    };
  });

  const totalSube = rows.reduce((s, r) => s + Number(r.subeCount || 0), 0);
  const totalYedam = rows.reduce((s, r) => s + Number(r.yedamCount || 0), 0);
  const totalTasinmaz = rows.reduce((s, r) => s + Number(r.tasinmazCount || 0), 0);
  const totalMulkiyet = rows.reduce((s, r) => s + Number(r.mulkiyetCount || 0), 0);
  const totalTahsis = rows.reduce((s, r) => s + Number(r.tahsisCount || 0), 0);
  const totalM2 = rows.reduce((s, r) => s + Number(r.kapaliAlanM2 || 0), 0);
  const totalGonullu = rows.reduce((s, r) => s + Number(r.aktifGonullu || 0), 0);
  const totalEtkinlik = rows.reduce((s, r) => s + Number(r.yillikEtkinlik || 0), 0);
  const totalGencUni = rows.reduce((s, r) => s + Number(r.uniCount || 0), 0);
  const totalGencLise = rows.reduce((s, r) => s + Number(r.liseCount || 0), 0);
  const totalAktifGenc = rows.reduce((s, r) => s + Number(r.aktifGenc || 0), 0);
  const totalAkran = rows.reduce((s, r) => s + Number(r.akranEgitmeni || 0), 0);

  const addictionHighlights = ADDICTION_TYPES.map((meta) => {
    const counts = yedamAgg.bagimliliklar[meta.key];
    const pct = yedamAgg.toplamDanisan > 0 ? (counts.toplam / yedamAgg.toplamDanisan) * 100 : 0;
    return {
      label: meta.shortLabel,
      value: counts.toplam.toLocaleString('tr-TR'),
      detail: `%${pct.toFixed(1)} · İlk: ${counts.ilkKez.toLocaleString('tr-TR')} · Tekrar: ${counts.tekrar.toLocaleString('tr-TR')}`,
      pct: Math.round(pct),
      barBg: meta.barBg,
    };
  }).sort((a, b) => (b.pct || 0) - (a.pct || 0));

  // Helper to compute regional or district bars
  const buildRegionBars = (getter: (p: ProvinceData) => number) => {
    if (selectedProvince) {
      const dists = PROVINCE_DISTRICTS_MAP[selectedProvince.id] || ['Merkez'];
      return dists.slice(0, 8).map((d, idx) => ({
        label: d,
        value: Math.max(5, Math.round(getter(selectedProvince) / dists.length * (0.65 + (idx % 3) * 0.15))),
        sub: `${selectedProvince.name} · İlçe payı`,
      }));
    }
    return TURKEY_REGIONS.map((reg) => {
      const list = provinces.filter((p) => p.region === reg);
      return {
        label: reg,
        value: list.reduce((sum, p) => sum + getter(p), 0),
        sub: `${list.length} il`,
      };
    }).sort((a, b) => b.value - a.value);
  };

  if (scope === 'yedam') {
    return {
      rows,
      kpis: [
        {
          label: 'Toplam Danışan',
          value: yedamAgg.toplamDanisan.toLocaleString('tr-TR'),
          sub: `${yedamAgg.merkezSayisi} YEDAM · ${yedamAgg.ilSayisi} il`,
          tone: 'emerald',
        },
        {
          label: 'İlk Kez Başvuran',
          value: yedamAgg.ilkKezBasvuran.toLocaleString('tr-TR'),
          sub: `Toplam içinde %${yedamAgg.ilkKezOrani.toFixed(1)} oran`,
        },
        {
          label: 'Toplam Klinik Görüşme',
          value: yedamAgg.operasyon.toplamGorusmeSayisi.toLocaleString('tr-TR'),
          sub: `${yedamAgg.operasyon.aileGorusmeSayisi.toLocaleString('tr-TR')} aile görüşmesi dahil`,
        },
        {
          label: 'Psikolog Günlük Ort.',
          value: yedamAgg.operasyon.psikologGunlukOrtDanisan.toLocaleString('tr-TR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }),
          sub: `${yedamAgg.operasyon.atolyeCalismasiSayisi.toLocaleString('tr-TR')} atölye çalışması`,
        },
      ],
      groupChartTitle: 'Bölgelere Göre YEDAM Danışan Dağılımı',
      groupBars: buildRegionBars((p) => getYedamStatsForProvince(p, period).toplamDanisan),
      topChartTitle: 'En Yüksek YEDAM Danışan Hacmine Sahip İlk 10 İl',
      topMetricKey: 'toplamDanisan',
      topLabelKey: 'name',
      secondarySectionTitle: 'YEDAM 5 Bağımlılık Türü Kırılımı',
      secondaryHighlights: addictionHighlights,
    };
  }

  if (scope === 'sube') {
    return {
      rows,
      kpis: [
        {
          label: 'Aktif Şube Sayısı',
          value: totalSube.toLocaleString('tr-TR'),
          sub: `${filteredProvinces.length} il/bölge kapsamı`,
          tone: 'emerald',
        },
        {
          label: 'Aktif Şube Gönüllüsü',
          value: totalGonullu.toLocaleString('tr-TR'),
          sub: '81 il + KKTC saha gönüllü ağı',
        },
        {
          label: 'Dönem Saha Etkinliği',
          value: totalEtkinlik.toLocaleString('tr-TR'),
          sub: `${periodOption.label} farkındalık ve eğitim`,
        },
        {
          label: 'Bağlı YEDAM & Taşınmaz',
          value: (totalYedam + totalTasinmaz).toLocaleString('tr-TR'),
          sub: `${totalYedam} YEDAM · ${totalTasinmaz} taşınmaz`,
        },
      ],
      groupChartTitle: 'Bölgelere Göre Şube Dağılımı',
      groupBars: buildRegionBars((p) => p.subeCount),
      topChartTitle: 'En Fazla Şubeye Sahip İlk 10 İl',
      topMetricKey: 'subeCount',
      topLabelKey: 'name',
      secondarySectionTitle: 'Şube Teşkilat Performans Göstergeleri',
      secondaryHighlights: [
        { label: 'Büyükşehir Şube Ağı', value: `${rnd(62, 'bs', 45)} Şube`, detail: '30 büyükşehir teşkilatı', pct: 52, barBg: 'bg-fuchsia-600' },
        { label: 'Anadolu İl Şubeleri', value: `${Math.max(1, totalSube - rnd(62, 'bs', 45))} Şube`, detail: '51 il + KKTC yapılanması', pct: 48, barBg: 'bg-emerald-600' },
        { label: 'Yıllık Plan Uyumu', value: `%${rnd(92, 'yp', 82)}`, detail: 'Genel Merkez hedef gerçekleşmesi', pct: 92, barBg: 'bg-teal-600' },
        { label: 'Aktif Kadın & Gençlik Kom.', value: `${rnd(112, 'km', 88)} Komisyon`, detail: 'Şube içi gönüllü çalışma grupları', pct: 93, barBg: 'bg-indigo-600' },
      ],
    };
  }

  if (scope === 'genc_yesilay') {
    // SUB-REPORT A: ÜNİVERSİTE KULÜPLERİ RAPORU
    if (subReport === 'universite_raporu') {
      const uniRows: GenericReportRow[] = [];
      for (const prov of filteredProvinces) {
        const detail = getProvinceGencYesilayDetails(prov.id, prov.name, prov.plate);
        detail.universities.forEach((u) => {
          uniRows.push({
            id: u.id,
            rowType: 'province',
            provinceRef: prov,
            plate: prov.plate,
            kod: u.code,
            kurum: u.universityName,
            ilAdi: prov.name,
            region: prov.region,
            aktifGenc: u.activeMembers,
            akranEgitmeni: u.peerEducators,
            etkinlikSayisi: Math.max(1, Math.round(u.annualEvents * pFactor)),
            erisimSayisi: Math.max(40, Math.round(u.studentsReached * pFactor)),
            durum: u.status,
          });
        });
      }

      const totalUniClubs = uniRows.length;
      const totalUniMembers = uniRows.reduce((s, r) => s + Number(r.aktifGenc || 0), 0);
      const totalUniPeers = uniRows.reduce((s, r) => s + Number(r.akranEgitmeni || 0), 0);
      const totalUniEvents = uniRows.reduce((s, r) => s + Number(r.etkinlikSayisi || 0), 0);
      const totalUniReach = uniRows.reduce((s, r) => s + Number(r.erisimSayisi || 0), 0);
      const highPerfCount = uniRows.filter((r) => r.durum === 'Yüksek Performans').length;

      const uniRegionBars = TURKEY_REGIONS.map((reg) => {
        const list = uniRows.filter((r) => r.region === reg);
        return {
          label: reg,
          value: list.length,
          sub: `${list.reduce((s, r) => s + Number(r.aktifGenc || 0), 0).toLocaleString('tr-TR')} üye`,
        };
      })
        .filter((b) => b.value > 0)
        .sort((a, b) => b.value - a.value);

      return {
        rows: uniRows,
        kpis: [
          {
            label: 'Üniversite Kulübü',
            value: totalUniClubs.toLocaleString('tr-TR'),
            sub: `${new Set(uniRows.map((r) => r.ilAdi)).size} ilde aktif kampüs topluluğu`,
            tone: 'emerald',
          },
          {
            label: 'Aktif Üniversiteli Üye',
            value: totalUniMembers.toLocaleString('tr-TR'),
            sub: `Kulüp başı ort. ${totalUniClubs ? Math.round(totalUniMembers / totalUniClubs) : 0} üye`,
          },
          {
            label: 'Üniversite Akran Eğitmeni',
            value: totalUniPeers.toLocaleString('tr-TR'),
            sub: `${totalUniEvents.toLocaleString('tr-TR')} dönem kampüs etkinliği`,
          },
          {
            label: 'Kampüs Öğrenci Erişimi',
            value: totalUniReach.toLocaleString('tr-TR'),
            sub: `${periodOption.label} · ${highPerfCount} yüksek performans kulübü`,
          },
        ],
        groupChartTitle: 'Bölgelere Göre Üniversite Kulübü Dağılımı',
        groupBars: uniRegionBars,
        topChartTitle: 'Aktif Üye Sayısına Göre İlk 10 Üniversite Kulübü',
        topMetricKey: 'aktifGenc',
        topLabelKey: 'kurum',
        secondarySectionTitle: 'Üniversite Kulüpleri Performans & Program Kırılımı',
        secondaryHighlights: [
          {
            label: 'Yüksek Performans Kulüpleri',
            value: `${highPerfCount} Kulüp`,
            detail: '320+ aktif üyeli öncü üniversite toplulukları',
            pct: Math.round((highPerfCount / Math.max(1, totalUniClubs)) * 100),
            barBg: 'bg-emerald-600',
          },
          {
            label: 'Standart Aktif Kulüpler',
            value: `${totalUniClubs - highPerfCount} Kulüp`,
            detail: 'Düzenli kampüs stand ve seminer faaliyeti',
            pct: Math.round(((totalUniClubs - highPerfCount) / Math.max(1, totalUniClubs)) * 100),
            barBg: 'bg-sky-600',
          },
          {
            label: 'Dumansız Kampüs & TBM',
            value: `${totalUniEvents.toLocaleString('tr-TR')} Etkinlik`,
            detail: `${periodOption.label} kampüs içi farkındalık`,
            pct: 84,
            barBg: 'bg-teal-600',
          },
          {
            label: 'Akran Eğitmeni Oranı',
            value: `%${((totalUniPeers / Math.max(1, totalUniMembers)) * 100).toFixed(1)}`,
            detail: `${totalUniPeers.toLocaleString('tr-TR')} sertifikalı öğrenci eğitmeni`,
            pct: Math.min(100, Math.round((totalUniPeers / Math.max(1, totalUniMembers)) * 100 * 6)),
            barBg: 'bg-amber-500',
          },
        ],
      };
    }

    // SUB-REPORT B: LİSE TEMSİLCİLİKLERİ RAPORU
    if (subReport === 'lise_raporu') {
      const liseRows: GenericReportRow[] = filteredProvinces.map((prov) => {
        const detail = getProvinceGencYesilayDetails(prov.id, prov.name, prov.plate);
        const byType = (type: string) =>
          detail.schoolTypeBreakdown.find((s) => s.type === type)?.count || 0;

        const liseCount = detail.stats.liseCount;
        const anadoluLise = byType('Anadolu Lisesi');
        const meslekLise = byType('Mesleki ve Teknik Anadolu Lisesi');
        const ihlLise = byType('Anadolu İmam Hatip Lisesi');
        const fenLise = byType('Fen Lisesi');
        const ozelLise = byType('Özel Lise & Kolej');
        const tbmSeminer = Math.max(2, Math.round(liseCount * 2.4 * pFactor));
        const erisimSayisi = Math.max(120, Math.round(liseCount * 185 * pFactor));

        return {
          id: `lise_${prov.id}`,
          rowType: 'province',
          provinceRef: prov,
          plate: prov.plate,
          name: prov.name,
          region: prov.region,
          liseCount,
          anadoluLise,
          meslekLise,
          ihlLise,
          fenLise,
          ozelLise,
          tbmSeminer,
          erisimSayisi,
        };
      });

      const totLise = liseRows.reduce((s, r) => s + Number(r.liseCount || 0), 0);
      const totAnadolu = liseRows.reduce((s, r) => s + Number(r.anadoluLise || 0), 0);
      const totMeslek = liseRows.reduce((s, r) => s + Number(r.meslekLise || 0), 0);
      const totIhl = liseRows.reduce((s, r) => s + Number(r.ihlLise || 0), 0);
      const totFen = liseRows.reduce((s, r) => s + Number(r.fenLise || 0), 0);
      const totOzel = liseRows.reduce((s, r) => s + Number(r.ozelLise || 0), 0);
      const totSeminer = liseRows.reduce((s, r) => s + Number(r.tbmSeminer || 0), 0);
      const totErisim = liseRows.reduce((s, r) => s + Number(r.erisimSayisi || 0), 0);

      const schoolTypeBars = [
        { label: 'Anadolu Lisesi', value: totAnadolu, sub: `%${Math.round((totAnadolu / Math.max(1, totLise)) * 100)} pay` },
        { label: 'Mesleki ve Teknik Anadolu Lisesi', value: totMeslek, sub: `%${Math.round((totMeslek / Math.max(1, totLise)) * 100)} pay` },
        { label: 'Anadolu İmam Hatip Lisesi', value: totIhl, sub: `%${Math.round((totIhl / Math.max(1, totLise)) * 100)} pay` },
        { label: 'Fen Lisesi', value: totFen, sub: `%${Math.round((totFen / Math.max(1, totLise)) * 100)} pay` },
        { label: 'Özel Lise & Kolej', value: totOzel, sub: `%${Math.round((totOzel / Math.max(1, totLise)) * 100)} pay` },
      ].sort((a, b) => b.value - a.value);

      return {
        rows: liseRows,
        kpis: [
          {
            label: 'Toplam Lise Temsilciliği',
            value: totLise.toLocaleString('tr-TR'),
            sub: `${filteredProvinces.length} ilde 5 farklı lise türü`,
            tone: 'emerald',
          },
          {
            label: 'Dönem TBM Semineri',
            value: totSeminer.toLocaleString('tr-TR'),
            sub: `${periodOption.label} · Rehber öğretmen eşliğinde`,
          },
          {
            label: 'Ulaşılan Lise Öğrencisi',
            value: totErisim.toLocaleString('tr-TR'),
            sub: 'Bağımlılıkla mücadele farkındalık erişimi',
          },
          {
            label: 'Aktif Lise Gönüllüsü',
            value: (totLise * 8).toLocaleString('tr-TR'),
            sub: 'Okul içi Yeşilay kolu temsilcileri',
          },
        ],
        groupChartTitle: 'Okul Türlerine Göre Lise Temsilciliği Dağılımı',
        groupBars: schoolTypeBars,
        topChartTitle: 'En Fazla Lise Temsilciliğine Sahip İlk 10 İl',
        topMetricKey: 'liseCount',
        topLabelKey: 'name',
        secondarySectionTitle: 'Lise Türü Kırılımı (5 Okul Türü)',
        secondaryHighlights: [
          { label: 'Anadolu Lisesi', value: totAnadolu.toLocaleString('tr-TR'), detail: 'En yaygın Genç Yeşilay lise ağı', pct: Math.round((totAnadolu / Math.max(1, totLise)) * 100), barBg: 'bg-emerald-600' },
          { label: 'Mesleki & Teknik AL', value: totMeslek.toLocaleString('tr-TR'), detail: 'Uygulamalı farkındalık atölyeleri', pct: Math.round((totMeslek / Math.max(1, totLise)) * 100), barBg: 'bg-blue-600' },
          { label: 'Anadolu İmam Hatip', value: totIhl.toLocaleString('tr-TR'), detail: 'Değerler ve sağlıklı yaşam kulüpleri', pct: Math.round((totIhl / Math.max(1, totLise)) * 100), barBg: 'bg-purple-600' },
          { label: 'Fen Lisesi', value: totFen.toLocaleString('tr-TR'), detail: 'Bilimsel proje ve akran liderliği', pct: Math.round((totFen / Math.max(1, totLise)) * 100), barBg: 'bg-lime-600' },
          { label: 'Özel Lise & Kolej', value: totOzel.toLocaleString('tr-TR'), detail: 'Özel okul protokol ve kulüpleri', pct: Math.round((totOzel / Math.max(1, totLise)) * 100), barBg: 'bg-amber-500' },
        ],
      };
    }

    // DEFAULT: GENEL ÖZET (ÜNİVERSİTE + LİSE)
    return {
      rows,
      kpis: [
        {
          label: 'Genç Yeşilay Topluluğu',
          value: (totalGencUni + totalGencLise).toLocaleString('tr-TR'),
          sub: `${totalGencUni} üniversite · ${totalGencLise.toLocaleString('tr-TR')} lise`,
          tone: 'emerald',
        },
        {
          label: 'Aktif Genç Gönüllü',
          value: totalAktifGenc.toLocaleString('tr-TR'),
          sub: `${filteredProvinces.length} il genelinde aktif üye`,
        },
        {
          label: 'Akran Eğitmeni',
          value: totalAkran.toLocaleString('tr-TR'),
          sub: 'Üniversite ve lise TBM formatörleri',
        },
        {
          label: 'Üniversite / Lise Oranı',
          value: `${totalGencUni} / ${totalGencLise.toLocaleString('tr-TR')}`,
          sub: 'Tüm kampüs ve liselerde temsil',
        },
      ],
      groupChartTitle: 'Bölgelere Göre Genç Yeşilay Toplulukları',
      groupBars: buildRegionBars((p) => getGencYesilayForProvince(p.id).total),
      topChartTitle: 'En Fazla Genç Yeşilay Topluluğuna Sahip İlk 10 İl',
      topMetricKey: 'gencTotal',
      topLabelKey: 'name',
      secondarySectionTitle: 'Genç Yeşilay Eğitim & Seminer Konuları',
      secondaryHighlights: [
        { label: 'Teknoloji & Ekran (TBM)', value: '%36', detail: 'En yüksek lise & üni seminer teması', pct: 36, barBg: 'bg-blue-600' },
        { label: 'Tütün & E-Sigara Önleme', value: '%31', detail: 'Dumansız kampüs kampanyaları', pct: 31, barBg: 'bg-emerald-600' },
        { label: 'Sağlıklı Yaşam & Liderlik', value: '%18', detail: 'Akran mentörlüğü ve kulüp projeleri', pct: 18, barBg: 'bg-lime-600' },
        { label: 'Madde & Dijital Kumar', value: '%15', detail: 'Farkındalık ve erken önleme', pct: 15, barBg: 'bg-purple-600' },
      ],
    };
  }

  if (scope === 'tasinmaz') {
    const totalKiralik = Math.max(0, totalTasinmaz - totalMulkiyet - totalTahsis);
    return {
      rows,
      kpis: [
        {
          label: 'Toplam Taşınmaz',
          value: totalTasinmaz.toLocaleString('tr-TR'),
          sub: `${filteredProvinces.length} ilde kayıtlı mülk & hizmet binası`,
          tone: 'emerald',
        },
        {
          label: 'Kurum Mülkiyeti',
          value: totalMulkiyet.toLocaleString('tr-TR'),
          sub: `Toplam portföyün %${Math.round((totalMulkiyet / Math.max(1, totalTasinmaz)) * 100)}’i`,
        },
        {
          label: 'Kamu Tahsisi & Kiralık',
          value: (totalTahsis + totalKiralik).toLocaleString('tr-TR'),
          sub: `${totalTahsis} tahsis · ${totalKiralik} kiralık`,
        },
        {
          label: 'Toplam Kapalı Alan',
          value: `${totalM2.toLocaleString('tr-TR')} m²`,
          sub: 'YEDAM, şube, gençlik merkezi ve kampüs',
        },
      ],
      groupChartTitle: 'Bölgelere Göre Taşınmaz Dağılımı',
      groupBars: buildRegionBars((p) => p.tasinmazCount),
      topChartTitle: 'En Fazla Taşınmaza Sahip İlk 10 İl',
      topMetricKey: 'tasinmazCount',
      topLabelKey: 'name',
      secondarySectionTitle: 'Mülkiyet & Kullanım Statüsü Kırılımı',
      secondaryHighlights: [
        { label: 'Yeşilay Mülkiyeti', value: totalMulkiyet.toLocaleString('tr-TR'), detail: 'Tapulu hizmet binaları ve kampüsler', pct: 42, barBg: 'bg-blue-600' },
        { label: 'Kamu Tahsisi', value: totalTahsis.toLocaleString('tr-TR'), detail: 'Valilik ve belediye tahsisli alanlar', pct: 36, barBg: 'bg-emerald-600' },
        { label: 'Kiralık Hizmet Binası', value: totalKiralik.toLocaleString('tr-TR'), detail: 'Merkezi lokasyon YEDAM/Şube', pct: 22, barBg: 'bg-amber-500' },
        { label: 'Aktif Kullanım Oranı', value: `%${rnd(96, 'tkul', 89)}`, detail: 'Bakımlı ve faal taşınmazlar', pct: 96, barBg: 'bg-teal-600' },
      ],
    };
  }

  if (scope === 'malzeme_harcama') {
    const rawMalzemeItems = [
      // Şube Malzemeleri
      { kod: 'MLZ-01', merkezTuru: 'Şube', merkezAdi: 'İstanbul Şubesi', ilAdi: 'İstanbul', kategori: 'Gıda', malzemeAdi: 'Kuru Gıda & İçecek Paketi', birim: 'Koli', miktar: 120, birimFiyat: 850 },
      { kod: 'MLZ-02', merkezTuru: 'Şube', merkezAdi: 'Ankara Şubesi', ilAdi: 'Ankara', kategori: 'Kırtasiye', malzemeAdi: 'Ofis Kağıdı A4 & Dosya', birim: 'Paket', miktar: 250, birimFiyat: 140 },
      { kod: 'MLZ-03', merkezTuru: 'Şube', merkezAdi: 'İzmir Şubesi', ilAdi: 'İzmir', kategori: 'Temizlik', malzemeAdi: 'Yüzey Temizleyici & Dezenfektan', birim: 'Litre', miktar: 180, birimFiyat: 95 },
      
      // YEDAM Malzemeleri
      { kod: 'MLZ-04', merkezTuru: 'YEDAM', merkezAdi: 'Kadıköy YEDAM', ilAdi: 'İstanbul', kategori: 'Kırtasiye', malzemeAdi: 'Danışmanlık Form & Dosya Seti', birim: 'Adet', miktar: 500, birimFiyat: 45 },
      { kod: 'MLZ-05', merkezTuru: 'YEDAM', merkezAdi: 'Çankaya YEDAM', ilAdi: 'Ankara', kategori: 'Temizlik', malzemeAdi: 'Hijyen & Dezenfeksiyon Seti', birim: 'Set', miktar: 40, birimFiyat: 620 },
      { kod: 'MLZ-06', merkezTuru: 'YEDAM', merkezAdi: 'Nilüfer YEDAM', ilAdi: 'Bursa', kategori: 'Gıda', malzemeAdi: 'Ofis İkram & Kuru Gıda', birim: 'Koli', miktar: 35, birimFiyat: 750 },

      // Gençlik Merkezi Malzemeleri
      { kod: 'MLZ-07', merkezTuru: 'Gençlik Merkezi', merkezAdi: 'İstanbul Gençlik Merkezi', ilAdi: 'İstanbul', kategori: 'Gıda', malzemeAdi: 'Atölye İkramlık & İçecek', birim: 'Koli', miktar: 150, birimFiyat: 650 },
      { kod: 'MLZ-08', merkezTuru: 'Gençlik Merkezi', merkezAdi: 'Ankara Gençlik Merkezi', ilAdi: 'Ankara', kategori: 'Kırtasiye', malzemeAdi: 'Atölye Boya & Sanat Seti', birim: 'Set', miktar: 85, birimFiyat: 320 },
      { kod: 'MLZ-09', merkezTuru: 'Gençlik Merkezi', merkezAdi: 'İzmir Gençlik Merkezi', ilAdi: 'İzmir', kategori: 'Temizlik', malzemeAdi: 'Genel Temizlik Malzemeleri', birim: 'Litre', miktar: 200, birimFiyat: 85 },

      // REHAB Merkezleri (Bursa, Diyarbakır, Kayseri)
      { kod: 'MLZ-10', merkezTuru: 'REHAB', merkezAdi: 'Bursa Nilüfer REHAB', ilAdi: 'Bursa', kategori: 'Gıda', malzemeAdi: 'Yatılı Hasta Kuru Gıda & Et/Tavuk', birim: 'Kg', miktar: 1250, birimFiyat: 185 },
      { kod: 'MLZ-11', merkezTuru: 'REHAB', merkezAdi: 'Diyarbakır Sur REHAB', ilAdi: 'Diyarbakır', kategori: 'Gıda', malzemeAdi: 'Günlük Sebze, Meyve & Süt Ürünleri', birim: 'Kg', miktar: 980, birimFiyat: 110 },
      { kod: 'MLZ-12', merkezTuru: 'REHAB', merkezAdi: 'Kayseri İncesu REHAB', ilAdi: 'Kayseri', kategori: 'Temizlik', malzemeAdi: 'Yatakhane Dezenfektan & Çamaşır Deterjanı', birim: 'Litre', miktar: 650, birimFiyat: 120 },
      { kod: 'MLZ-13', merkezTuru: 'REHAB', merkezAdi: 'Bursa Nilüfer REHAB', ilAdi: 'Bursa', kategori: 'Kırtasiye', malzemeAdi: 'Mesleki Atölye Eğitim Kırtasiyesi', birim: 'Set', miktar: 120, birimFiyat: 240 },

      // Kamp Merkezleri (Düzce Yaylagöl, Osmaniye Aslantaş)
      { kod: 'MLZ-14', merkezTuru: 'Kamp', merkezAdi: 'Düzce Yaylagöl Kamp Merkezi', ilAdi: 'Düzce', kategori: 'Gıda', malzemeAdi: 'Kamp Yemekhane Kuru Gıda & Kahvaltılık', birim: 'Koli', miktar: 420, birimFiyat: 920 },
      { kod: 'MLZ-15', merkezTuru: 'Kamp', merkezAdi: 'Düzce Yaylagöl Kamp Merkezi', ilAdi: 'Düzce', kategori: 'Temizlik', malzemeAdi: 'Çadır & Tesis Hijyen Malzemeleri', birim: 'Litre', miktar: 340, birimFiyat: 130 },
      { kod: 'MLZ-16', merkezTuru: 'Kamp', merkezAdi: 'Osmaniye Aslantaş Kampı', ilAdi: 'Osmaniye', kategori: 'Kırtasiye', malzemeAdi: 'İzcilik & Oryantiring Eğitim Kılavuzları', birim: 'Adet', miktar: 600, birimFiyat: 75 },
      { kod: 'MLZ-17', merkezTuru: 'Kamp', merkezAdi: 'Osmaniye Aslantaş Kampı', ilAdi: 'Osmaniye', kategori: 'Gıda', malzemeAdi: 'Kamp İçecek & Mangal/Yemek Paketi', birim: 'Koli', miktar: 280, birimFiyat: 840 },
    ];

    const mappedRows: GenericReportRow[] = rawMalzemeItems
      .filter((item) => {
        if (subReport === 'gida' && item.kategori !== 'Gıda') return false;
        if (subReport === 'kirtasiye' && item.kategori !== 'Kırtasiye') return false;
        if (subReport === 'temizlik' && item.kategori !== 'Temizlik') return false;
        if (provinceFilter !== 'all') {
          const prov = provinces.find((p) => p.id === provinceFilter);
          if (prov && item.ilAdi !== prov.name) return false;
        }
        return true;
      })
      .map((item, idx) => {
        const miktar = rnd(item.miktar, `${item.kod}_mik`, 10);
        const birimFiyat = rnd(item.birimFiyat, `${item.kod}_fiy`, 50);
        const toplamHarcamaTL = miktar * birimFiyat;
        return {
          id: item.kod,
          rowType: 'gm',
          kod: item.kod,
          merkezTuru: item.merkezTuru,
          merkezAdi: item.merkezAdi,
          ilAdi: item.ilAdi,
          kategori: item.kategori,
          malzemeAdi: item.malzemeAdi,
          birim: item.birim,
          miktar,
          birimFiyatTL: birimFiyat,
          toplamHarcamaTL,
        };
      });

    const totalHarcama = mappedRows.reduce((s, r) => s + Number(r.toplamHarcamaTL || 0), 0);
    const gidaTotal = mappedRows
      .filter((r) => r.kategori === 'Gıda')
      .reduce((s, r) => s + Number(r.toplamHarcamaTL || 0), 0);
    const kirtTotal = mappedRows
      .filter((r) => r.kategori === 'Kırtasiye')
      .reduce((s, r) => s + Number(r.toplamHarcamaTL || 0), 0);
    const temizTotal = mappedRows
      .filter((r) => r.kategori === 'Temizlik')
      .reduce((s, r) => s + Number(r.toplamHarcamaTL || 0), 0);

    const groupBars = [
      { label: 'Gıda Malzemeleri', value: gidaTotal, sub: 'Kuru gıda, et, sebze & içecek' },
      { label: 'Kırtasiye Malzemeleri', value: kirtTotal, sub: 'Ofis, eğitim & semir. sarf' },
      { label: 'Temizlik Malzemeleri', value: temizTotal, sub: 'Hijyen, dezenfektan & deterjan' },
    ];

    return {
      rows: mappedRows,
      kpis: [
        {
          label: 'Toplam Malzeme Harcaması',
          value: formatCurrencyTL(totalHarcama),
          sub: `${periodOption.label} · Şube, YEDAM, Gençlik, REHAB & Kamp`,
          tone: 'emerald',
        },
        {
          label: 'Gıda Harcamaları',
          value: formatCurrencyTL(gidaTotal),
          sub: `${Math.round((gidaTotal / Math.max(1, totalHarcama)) * 100)}% toplam pay`,
        },
        {
          label: 'Temizlik Harcamaları',
          value: formatCurrencyTL(temizTotal),
          sub: `${Math.round((temizTotal / Math.max(1, totalHarcama)) * 100)}% toplam pay`,
        },
        {
          label: 'Kırtasiye Harcamaları',
          value: formatCurrencyTL(kirtTotal),
          sub: `${Math.round((kirtTotal / Math.max(1, totalHarcama)) * 100)}% toplam pay`,
        },
      ],
      groupChartTitle: 'Kategorilere Göre Harcama Dağılımı (₺)',
      groupBars,
      topChartTitle: 'En Yüksek Harcama Tutarındaki Malzeme Kalemleri',
      topMetricKey: 'toplamHarcamaTL',
      topLabelKey: 'malzemeAdi',
      secondarySectionTitle: 'Merkez Türlerine Göre Malzeme & Harcama Özeti',
      secondaryHighlights: ['Şube', 'YEDAM', 'Gençlik Merkezi', 'REHAB', 'Kamp'].map((tur) => {
        const list = mappedRows.filter((r) => r.merkezTuru === tur);
        const t = list.reduce((s, r) => s + Number(r.toplamHarcamaTL || 0), 0);
        return {
          label: tur,
          value: formatCurrencyTL(t),
          detail: `${list.length} malzeme kalemi`,
          pct: Math.round((t / Math.max(1, totalHarcama)) * 100),
          barBg: tur === 'REHAB' ? 'bg-orange-600' : tur === 'Kamp' ? 'bg-teal-600' : 'bg-emerald-600',
        };
      }),
    };
  }

  // Default: konsolide (Tümü)
  const uyefTotalAct = UYEF_COUNTRIES.reduce((s, c) => {
    const st = getUyefCountryStats(c, randomSeed);
    return s + Math.max(1, Math.round(st.annualActivityVolume * pFactor));
  }, 0);

  return {
    rows,
    kpis: [
      {
        label: 'Teşkilat & Saha Ağı',
        value: totalSube.toLocaleString('tr-TR'),
        sub: `${totalYedam} YEDAM · ${totalTasinmaz} taşınmaz`,
        tone: 'emerald',
      },
      {
        label: 'YEDAM Danışan Hacmi',
        value: yedamAgg.toplamDanisan.toLocaleString('tr-TR'),
        sub: `${periodOption.label} · %${yedamAgg.ilkKezOrani.toFixed(1)} ilk başvuru`,
      },
      {
        label: 'Genç Yeşilay Ağı',
        value: (totalGencUni + totalGencLise).toLocaleString('tr-TR'),
        sub: `${totalAktifGenc.toLocaleString('tr-TR')} aktif genç üye`,
      },
      {
        label: 'UYEF Uluslararası Ağ',
        value: `${UYEF_COUNTRIES.length} Ülke`,
        sub: `${uyefTotalAct.toLocaleString('tr-TR')} dönem faaliyeti · 6 kıta`,
      },
    ],
    groupChartTitle: 'Bölgelere Göre YEDAM Danışan Dağılımı',
    groupBars: buildRegionBars((p) => getYedamStatsForProvince(p, period).toplamDanisan),
    topChartTitle: 'En Yüksek YEDAM Danışan Hacmine Sahip İlk 10 İl',
    topMetricKey: 'toplamDanisan',
    topLabelKey: 'name',
    secondarySectionTitle: 'YEDAM 5 Bağımlılık Türü Kırılımı',
    secondaryHighlights: addictionHighlights,
  };
}
