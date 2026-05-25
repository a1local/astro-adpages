import type {
  LocalBusinessSchemaInput,
  MetadataChecklistOptions,
  ServiceAreaPageMatrixInput
} from "./schema.js";

export {
  buildLocalBusinessSchema,
  buildLocalBusinessSchemaData,
  buildServiceAreaPageMatrix,
  checkAstroPageMetadata,
  serializeJsonLd,
  slugify
} from "./schema.js";

export type {
  AreaServedInput,
  FrontmatterLike,
  GeoCoordinatesInput,
  JsonLdScriptData,
  LocalBusinessSchemaData,
  LocalBusinessSchemaDataOptions,
  LocalBusinessSchemaInput,
  MetadataChecklistItem,
  MetadataChecklistOptions,
  MetadataChecklistResult,
  MetadataStatus,
  NamedSchemaEntity,
  PostalAddressInput,
  SchemaObject,
  SchemaValue,
  ServiceAreaEntity,
  ServiceAreaEntityInput,
  ServiceAreaMatrixEntityInput,
  ServiceAreaPageEntry,
  ServiceAreaPageMatrix,
  ServiceAreaPageMatrixInput,
  ServiceAreaPageStatus,
  ServiceSchemaInput
} from "./schema.js";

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

export function adpagesAstro(options: AdPagesAstroIntegrationOptions = {}): AstroIntegrationLike {
  const enabled = options.enabled !== false;

  return {
    name: options.name || "@a1local/astro-adpages",
    hooks: {
      "astro:config:setup": () => {
        if (!enabled) {
          return;
        }
      }
    }
  };
}

export const adpages = adpagesAstro;
export default adpagesAstro;
