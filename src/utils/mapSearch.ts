import { ProvinceData } from '../types';
import { getDistrictsForProvince } from '../data/turkeyDistrictsData';
import { UYEF_COUNTRIES, UyefCountry } from '../data/uyefCountriesData';

/**
 * Normalizes Turkish strings for responsive letter-by-letter matching,
 * supporting both exact Turkish characters (ç, ğ, ı, ö, ş, ü) and ASCII equivalents.
 */
export function normalizeTurkish(value: string): string {
  return value
    .trim()
    .toLocaleLowerCase('tr-TR')
    .replace(/ı/g, 'i')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/â/g, 'a')
    .replace(/î/g, 'i')
    .replace(/û/g, 'u');
}

export interface CitySearchMatch {
  province: ProvinceData;
  score: number;
  matchedDistrict?: string;
  isPrefix: boolean;
}

export interface CountrySearchMatch {
  country: UyefCountry;
  score: number;
  isPrefix: boolean;
}

export function searchCitiesAndCountries(
  rawQuery: string,
  provinces: ProvinceData[]
): {
  cities: CitySearchMatch[];
  countries: CountrySearchMatch[];
} {
  const qLower = rawQuery.trim().toLocaleLowerCase('tr-TR');
  const qNorm = normalizeTurkish(rawQuery);

  if (!qNorm) {
    return { cities: [], countries: [] };
  }

  const cities: CitySearchMatch[] = [];
  for (const prov of provinces) {
    const pLower = prov.name.toLocaleLowerCase('tr-TR');
    const pNorm = normalizeTurkish(prov.name);
    const plateStr = prov.plate ? String(prov.plate) : '';

    if (pLower.startsWith(qLower) || pNorm.startsWith(qNorm)) {
      cities.push({ province: prov, score: 100, isPrefix: true });
      continue;
    }

    if (pLower.includes(qLower) || pNorm.includes(qNorm) || plateStr === qNorm) {
      cities.push({ province: prov, score: 65, isPrefix: false });
      continue;
    }

    const districts = getDistrictsForProvince(prov.id);
    const distPrefix = districts.find(
      (d) =>
        d.name.toLocaleLowerCase('tr-TR').startsWith(qLower) ||
        normalizeTurkish(d.name).startsWith(qNorm)
    );
    if (distPrefix) {
      cities.push({
        province: prov,
        score: 50,
        matchedDistrict: distPrefix.name,
        isPrefix: false,
      });
      continue;
    }

    const distContains = districts.find(
      (d) =>
        d.name.toLocaleLowerCase('tr-TR').includes(qLower) ||
        normalizeTurkish(d.name).includes(qNorm)
    );
    if (distContains) {
      cities.push({
        province: prov,
        score: 30,
        matchedDistrict: distContains.name,
        isPrefix: false,
      });
    }
  }

  cities.sort(
    (a, b) =>
      b.score - a.score ||
      a.province.name.localeCompare(b.province.name, 'tr-TR')
  );

  const countries: CountrySearchMatch[] = [];
  for (const country of UYEF_COUNTRIES) {
    const cLower = country.name.toLocaleLowerCase('tr-TR');
    const cNorm = normalizeTurkish(country.name);
    const capLower = country.capital.toLocaleLowerCase('tr-TR');
    const capNorm = normalizeTurkish(country.capital);
    const contLower = country.continent.toLocaleLowerCase('tr-TR');
    const contNorm = normalizeTurkish(country.continent);

    if (cLower.startsWith(qLower) || cNorm.startsWith(qNorm)) {
      countries.push({ country, score: 100, isPrefix: true });
      continue;
    }

    if (cLower.includes(qLower) || cNorm.includes(qNorm)) {
      countries.push({ country, score: 70, isPrefix: false });
      continue;
    }

    if (
      capLower.startsWith(qLower) ||
      capNorm.startsWith(qNorm) ||
      capLower.includes(qLower) ||
      capNorm.includes(qNorm)
    ) {
      countries.push({ country, score: 45, isPrefix: false });
      continue;
    }

    if (contLower.includes(qLower) || contNorm.includes(qNorm)) {
      countries.push({ country, score: 25, isPrefix: false });
    }
  }

  countries.sort(
    (a, b) =>
      b.score - a.score ||
      a.country.name.localeCompare(b.country.name, 'tr-TR')
  );

  return { cities, countries };
}
