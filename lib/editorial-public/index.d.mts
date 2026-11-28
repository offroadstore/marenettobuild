import type { EditorialActive } from '../api-client-react/src/generated/api.schemas';
export function pathKey(path: string): string;
export function matchesPath(entry: EditorialActive, path: string): boolean;
export function publicIndex(active: EditorialActive[]): EditorialActive[];
export function publicPage(active: EditorialActive[], path: string): EditorialActive[];
