import * as XLSX from 'xlsx';

export interface ExcelExportColumn {
  key: string;
  label: string;
}

export interface ExcelExportKpi {
  label: string;
  value: string;
  sub: string;
  deltaPct?: number;
}

export interface ExcelExportPayload {
  title: string;
  scopeLabel: string;
  periodLabel: string;
  filterLabel: string;
  kpis: ExcelExportKpi[];
  columns: ExcelExportColumn[];
  rows: Record<string, string | number>[];
  totalsRow?: Record<string, string>;
}

/**
 * Generates a formatted multi-sheet .xlsx workbook containing:
 * 1) "Yönetici Özeti" (report metadata + KPI summary + period deltas)
 * 2) "Detay Veri" (table headers + filtered rows + totals/averages row)
 */
export function exportReportToExcel(payload: ExcelExportPayload): string {
  const wb = XLSX.utils.book_new();
  const nowStr = new Date().toLocaleString('tr-TR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });

  // Sheet 1: Yönetici Özeti
  const summaryAoA: (string | number)[][] = [
    ['YEŞİLAY BİLGİ YÖNETİM SİSTEMİ — KURUMSAL RAPOR ÖZETİ'],
    [],
    ['Rapor Başlığı', payload.title],
    ['Rapor Alanı', payload.scopeLabel],
    ['Dönem', payload.periodLabel],
    ['Aktif Filtre', payload.filterLabel],
    ['Oluşturulma Tarihi', nowStr],
    ['Toplam Kayıt Sayısı', payload.rows.length],
    [],
    ['Temel Gösterge (KPI)', 'Değer', 'Önceki Dönem Değişim', 'Açıklama'],
    ...payload.kpis.map((k) => [
      k.label,
      k.value,
      k.deltaPct !== undefined
        ? `${k.deltaPct >= 0 ? '+' : ''}${k.deltaPct.toLocaleString('tr-TR', {
            minimumFractionDigits: 1,
            maximumFractionDigits: 1,
          })}%`
        : '—',
      k.sub,
    ]),
  ];

  const summarySheet = XLSX.utils.aoa_to_sheet(summaryAoA);
  summarySheet['!cols'] = [
    { wch: 30 },
    { wch: 24 },
    { wch: 22 },
    { wch: 44 },
  ];
  XLSX.utils.book_append_sheet(wb, summarySheet, 'Yönetici Özeti');

  // Sheet 2: Detay Veri
  const headerRow = payload.columns.map((c) => c.label);
  const dataRows = payload.rows.map((row) =>
    payload.columns.map((col) => {
      const v = row[col.key];
      return v === undefined || v === null ? '' : v;
    })
  );

  const detailAoA: (string | number)[][] = [headerRow, ...dataRows];
  if (payload.totalsRow) {
    detailAoA.push(payload.columns.map((col) => payload.totalsRow?.[col.key] ?? ''));
  }

  const detailSheet = XLSX.utils.aoa_to_sheet(detailAoA);
  detailSheet['!cols'] = payload.columns.map((col, idx) => {
    let maxLen = col.label.length + 4;
    for (let i = 0; i < Math.min(dataRows.length, 100); i++) {
      const cellLen = String(dataRows[i][idx] ?? '').length + 3;
      if (cellLen > maxLen) maxLen = cellLen;
    }
    if (payload.totalsRow) {
      const tLen = String(payload.totalsRow[col.key] ?? '').length + 3;
      if (tLen > maxLen) maxLen = tLen;
    }
    return { wch: Math.min(44, Math.max(12, maxLen)) };
  });

  XLSX.utils.book_append_sheet(wb, detailSheet, 'Detay Veri');

  const safeName = payload.title
    .toLowerCase()
    .replace(/[^a-z0-9ğüşıöç_-]+/gi, '_')
    .replace(/^_+|_+$/g, '');
  const dateStamp = new Date().toISOString().slice(0, 10);
  const fileName = `yesilay_${safeName || 'rapor'}_${dateStamp}.xlsx`;

  XLSX.writeFile(wb, fileName);
  return fileName;
}
