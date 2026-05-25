import type { LocalBusinessSchemaInput, MetadataChecklistOptions, ServiceAreaPageMatrixInput } from "./schema.js";
export { buildLocalBusinessSchema, buildLocalBusinessSchemaData, buildServiceAreaPageMatrix, checkAstroPageMetadata, serializeJsonLd, slugify } from "./schema.js";
export type { AreaServedInput, FrontmatterLike, GeoCoordinatesInput, JsonLdScriptData, LocalBusinessSchemaData, LocalBusinessSchemaDataOptions, LocalBusinessSchemaInput, MetadataChecklistItem, MetadataChecklistOptions, MetadataChecklistResult, MetadataStatus, NamedSchemaEntity, PostalAddressInput, SchemaObject, SchemaValue, ServiceAreaEntity, ServiceAreaEntityInput, ServiceAreaMatrixEntityInput, ServiceAreaPageEntry, ServiceAreaPageMatrix, ServiceAreaPageMatrixInput, ServiceAreaPageStatus, ServiceSchemaInput } from "./schema.js";
export type AstroIntegrationHook = (...args: unknown[]) => void | Promise<void>;
export interface AstroIntegrationLike {
    name: string;
    hooks: Record<string, AstroIntegrationHook>;
}
export interface AdPagesMonetizationOptions {
    enabled?: boolean;
    plan?: "free" | "pro" | "agency";
    auditUpsellUrl?: string;
    leadCaptureUrl?: string;
}
export interface AdPagesAstroIntegrationOptions {
    enabled?: boolean;
    name?: string;
    business?: LocalBusinessSchemaInput;
    metadata?: MetadataChecklistOptions;
    serviceAreaMatrix?: ServiceAreaPageMatrixInput;
    monetization?: AdPagesMonetizationOptions;
}
export declare function adpagesAstro(options?: AdPagesAstroIntegrationOptions): AstroIntegrationLike;
export declare const adpages: typeof adpagesAstro;
export default adpagesAstro;
//# sourceMappingURL=index.d.ts.map