export { buildLocalBusinessSchema, buildLocalBusinessSchemaData, buildServiceAreaPageMatrix, checkAstroPageMetadata, serializeJsonLd, slugify } from "./schema.js";
export function adpagesAstro(options = {}) {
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
//# sourceMappingURL=index.js.map