export type SchemaValue = string | number | boolean | null | SchemaObject | SchemaValue[];
export interface SchemaObject {
    [key: string]: SchemaValue | undefined;
}
export interface PostalAddressInput {
    streetAddress?: string;
    addressLocality?: string;
    addressRegion?: string;
    postalCode?: string;
    addressCountry?: string;
}
export interface GeoCoordinatesInput {
    latitude: number;
    longitude: number;
}
export interface NamedSchemaEntity {
    name: string;
    url?: string;
    sameAs?: string;
}
export type AreaServedInput = string | NamedSchemaEntity;
export type ServiceSchemaInput = string | NamedSchemaEntity;
export interface LocalBusinessSchemaInput {
    name: string;
    businessType?: string;
    url?: string;
    telephone?: string;
    email?: string;
    description?: string;
    priceRange?: string;
    logo?: string;
    image?: string | string[];
    sameAs?: string[];
    openingHours?: string[];
    address?: PostalAddressInput;
    geo?: GeoCoordinatesInput;
    areaServed?: AreaServedInput[];
    services?: ServiceSchemaInput[];
}
export interface JsonLdScriptData {
    type: "application/ld+json";
    json: string;
    props: {
        type: "application/ld+json";
    };
}
export interface LocalBusinessSchemaData {
    schema: SchemaObject;
    script: JsonLdScriptData;
}
export interface LocalBusinessSchemaDataOptions {
    pretty?: boolean;
}
export type MetadataStatus = "pass" | "warn" | "fail";
export interface MetadataChecklistItem {
    id: string;
    label: string;
    status: MetadataStatus;
    message: string;
    value?: string;
}
export interface MetadataChecklistResult {
    ok: boolean;
    score: number;
    items: MetadataChecklistItem[];
    missing: string[];
    warnings: string[];
}
export interface MetadataChecklistOptions {
    minTitleLength?: number;
    maxTitleLength?: number;
    minDescriptionLength?: number;
    maxDescriptionLength?: number;
    requireCanonical?: boolean;
    requireLocalSignal?: boolean;
    requireOgImage?: boolean;
}
export type FrontmatterLike = Record<string, unknown>;
export interface ServiceAreaEntityInput {
    name: string;
    slug?: string;
    id?: string;
    priority?: number;
}
export type ServiceAreaMatrixEntityInput = string | ServiceAreaEntityInput;
export type ServiceAreaPageStatus = "draft" | "ready" | "blocked";
export interface ServiceAreaPageMatrixInput {
    services: ServiceAreaMatrixEntityInput[];
    areas: ServiceAreaMatrixEntityInput[];
    basePath?: string;
    pathPattern?: string;
    defaultStatus?: ServiceAreaPageStatus;
}
export interface ServiceAreaEntity {
    id: string;
    name: string;
    slug: string;
    priority: number;
}
export interface ServiceAreaPageEntry {
    id: string;
    service: ServiceAreaEntity;
    area: ServiceAreaEntity;
    path: string;
    title: string;
    description: string;
    status: ServiceAreaPageStatus;
}
export interface ServiceAreaPageMatrix {
    entries: ServiceAreaPageEntry[];
    services: ServiceAreaEntity[];
    areas: ServiceAreaEntity[];
    byService: Record<string, ServiceAreaPageEntry[]>;
    byArea: Record<string, ServiceAreaPageEntry[]>;
    total: number;
}
export declare function buildLocalBusinessSchema(input: LocalBusinessSchemaInput): SchemaObject;
export declare function buildLocalBusinessSchemaData(input: LocalBusinessSchemaInput, options?: LocalBusinessSchemaDataOptions): LocalBusinessSchemaData;
export declare function serializeJsonLd(schema: SchemaObject, space?: number): string;
export declare function checkAstroPageMetadata(frontmatter: FrontmatterLike, options?: MetadataChecklistOptions): MetadataChecklistResult;
export declare function buildServiceAreaPageMatrix(input: ServiceAreaPageMatrixInput): ServiceAreaPageMatrix;
export declare function slugify(value: string): string;
//# sourceMappingURL=schema.d.ts.map