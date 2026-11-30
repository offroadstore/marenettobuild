export declare const homeHeadings: Record<string, string>;
export declare const placeFacts: Record<string, [string, 'coast' | 'hill' | 'mountain', string, string]>;
export declare function seoOverride(edition: { id?: string; locale?: string }): { title: string; description?: string } | undefined;
