export function headCompression<T extends (...args: any[]) => any>(middleware: T): T;
export function encodingRequest<T>(req:T):T;
export function compressibleMime(req:any,res:any):boolean;
