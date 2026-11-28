import { briefsA } from './briefs-a';
import { briefsB } from './briefs-b';
import { briefsAr } from './briefs-ar';
export const briefs: Record<string, Record<string,string>> = { ...briefsA, ...briefsB, ...briefsAr };
