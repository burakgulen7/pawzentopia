/**
 * Prices are stored in src/data/prices.json (editable in Pages CMS under "Tarifs").
 * Every text exists per language (field_fr, field_en, field_tr); amounts in euros.
 * The pricing section, the service-card hover texts and the urgent panel all read from here.
 */
import data from '../data/prices.json';
import { defaultLang, type Lang } from '../i18n';

/** Accept numbers written as text by an editor; empty values become undefined. */
export const num = (v: unknown) =>
  v === null || v === undefined || v === '' || !Number.isFinite(Number(v)) ? undefined : Number(v);

type Localised = Record<string, unknown>;

/** Text of a field in the given language, falling back to French, then to ''. */
export const tx = (obj: Localised | undefined, field: string, lang: Lang) =>
  String(obj?.[`${field}_${lang}`] ?? obj?.[`${field}_${defaultLang}`] ?? '').trim();

export type Unit = 'none' | 'day' | 'visit' | 'hour';
/** min 0 = free; no min = on quote; fromPrice = "from …". */
export type PriceRow = Localised & {
  key?: string;
  size?: string;
  min?: number;
  max?: number;
  unit: Unit;
  fromPrice?: boolean;
};

const rowsOf = (group: { rows?: unknown[] } | undefined): PriceRow[] =>
  (group?.rows ?? []).map((r) => {
    const row = r as Localised;
    const min = num(row.min ?? row.price);
    const max = num(row.max);
    const unit = (['none', 'day', 'visit', 'hour'] as const).find((u) => u === row.unit) ?? 'none';
    return { ...row, key: row.key as string | undefined, size: row.size as string | undefined, min, max, unit, fromPrice: row.fromPrice === true };
  });

export const training = { ...(data.training as Localised), rows: rowsOf(data.training) };
export const boarding = { ...(data.boarding as Localised), rows: rowsOf(data.boarding) };
export const visits = { ...(data.visits as Localised), rows: rowsOf(data.visits) };
export const grooming = { ...(data.grooming as Localised), rows: rowsOf(data.grooming) };
export const crechePack = (data.boarding.crechePack ?? {}) as Localised & { days?: number; percent?: number };
export const trialDay = (data.boarding.trial ?? {}) as Localised & { discount?: number };
export const visitSurcharge = (data.visits.surcharge ?? {}) as Localised & { amount?: number; km?: number };
export const emergency = data.emergency as Localised;

const amounts = (rows: PriceRow[]) => rows.map((r) => r.min).filter((n): n is number => n !== undefined && n > 0);
const lowest = (rows: PriceRow[]) => (amounts(rows).length ? Math.min(...amounts(rows)) : undefined);

/** Values used in the service cards' hover texts. */
export const highlights = {
  boardingMin: lowest(boarding.rows),
  boardingMax: amounts(boarding.rows).length ? Math.max(...amounts(boarding.rows)) : undefined,
  sessionPrice: training.rows.find((r) => r.key === 'session')?.min,
  assessmentPrice: training.rows.find((r) => r.key === 'assessment')?.min,
  visitPrice: lowest(visits.rows),
  dogFrom: visits.rows.find((r) => r.key === 'dog')?.min,
  catFrom: visits.rows.find((r) => r.key === 'cat')?.min,
};

/** Trial day: each size's price minus the discount. */
export const trialRange = (() => {
  const discount = num(trialDay.discount) ?? 0;
  const list = amounts(boarding.rows).map((n) => Math.max(0, n - discount));
  return list.length ? { min: Math.min(...list), max: Math.max(...list) } : undefined;
})();
