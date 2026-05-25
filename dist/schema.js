const DEFAULT_BUSINESS_TYPE = "LocalBusiness";
const DEFAULT_METADATA_OPTIONS = {
    minTitleLength: 20,
    maxTitleLength: 65,
    minDescriptionLength: 70,
    maxDescriptionLength: 165,
    requireCanonical: true,
    requireLocalSignal: true,
    requireOgImage: false
};
export function buildLocalBusinessSchema(input) {
    const schema = {
        "@context": "https://schema.org",
        "@type": input.businessType || DEFAULT_BUSINESS_TYPE,
        name: input.name
    };
    addIfPresent(schema, "url", input.url);
    addIfPresent(schema, "telephone", input.telephone);
    addIfPresent(schema, "email", input.email);
    addIfPresent(schema, "description", input.description);
    addIfPresent(schema, "priceRange", input.priceRange);
    addIfPresent(schema, "logo", input.logo);
    addIfPresent(schema, "image", input.image);
    if (input.sameAs?.length) {
        schema.sameAs = input.sameAs;
    }
    if (input.openingHours?.length) {
        schema.openingHours = input.openingHours;
    }
    if (input.address && hasDefinedValue(input.address)) {
        schema.address = {
            "@type": "PostalAddress",
            ...stripUndefined(input.address)
        };
    }
    if (input.geo) {
        schema.geo = {
            "@type": "GeoCoordinates",
            latitude: input.geo.latitude,
            longitude: input.geo.longitude
        };
    }
    if (input.areaServed?.length) {
        schema.areaServed = input.areaServed.map(toPlaceSchema);
    }
    if (input.services?.length) {
        schema.makesOffer = input.services.map((service) => ({
            "@type": "Offer",
            itemOffered: toServiceSchema(service)
        }));
    }
    return schema;
}
export function buildLocalBusinessSchemaData(input, options = {}) {
    const schema = buildLocalBusinessSchema(input);
    const json = serializeJsonLd(schema, options.pretty === true ? 2 : 0);
    return {
        schema,
        script: {
            type: "application/ld+json",
            json,
            props: {
                type: "application/ld+json"
            }
        }
    };
}
export function serializeJsonLd(schema, space = 0) {
    return JSON.stringify(schema, null, space).replace(/</g, "\\u003c");
}
export function checkAstroPageMetadata(frontmatter, options = {}) {
    const config = { ...DEFAULT_METADATA_OPTIONS, ...options };
    const items = [];
    const title = firstString(frontmatter, ["title"], ["seo", "title"], ["meta", "title"], ["metaTitle"]);
    const description = firstString(frontmatter, ["description"], ["seo", "description"], ["meta", "description"], ["metaDescription"]);
    const canonical = firstString(frontmatter, ["canonical"], ["canonicalUrl"], ["seo", "canonical"]);
    const localSignal = firstString(frontmatter, ["serviceArea"], ["area"], ["city"], ["suburb"], ["location"], ["business", "address", "addressLocality"]);
    const ogImage = firstString(frontmatter, ["image"], ["heroImage"], ["ogImage"], ["openGraph", "image"], ["seo", "image"]);
    const noindex = firstBoolean(frontmatter, ["noindex"], ["robots", "noindex"], ["seo", "noindex"]);
    items.push(lengthCheck("title", "SEO title", title, config.minTitleLength, config.maxTitleLength));
    items.push(lengthCheck("description", "Meta description", description, config.minDescriptionLength, config.maxDescriptionLength));
    if (config.requireCanonical) {
        items.push({
            id: "canonical",
            label: "Canonical URL",
            status: canonical && isAbsoluteHttpUrl(canonical) ? "pass" : "fail",
            message: canonical ? "Canonical should be an absolute HTTP URL." : "Canonical URL is missing.",
            value: canonical
        });
    }
    if (config.requireLocalSignal) {
        items.push({
            id: "local-signal",
            label: "Local signal",
            status: localSignal ? "pass" : "fail",
            message: localSignal ? "Page includes a locality or service-area signal." : "Add a city, suburb, or service-area field.",
            value: localSignal
        });
    }
    if (config.requireOgImage) {
        items.push({
            id: "og-image",
            label: "Open Graph image",
            status: ogImage ? "pass" : "warn",
            message: ogImage ? "Social preview image is present." : "Add an image for social and share previews.",
            value: ogImage
        });
    }
    items.push({
        id: "indexable",
        label: "Indexable",
        status: noindex === true ? "warn" : "pass",
        message: noindex === true ? "Page is marked noindex." : "Page is not marked noindex."
    });
    const missing = items.filter((item) => item.status === "fail").map((item) => item.id);
    const warnings = items.filter((item) => item.status === "warn").map((item) => item.id);
    const score = items.length === 0 ? 100 : Math.round((items.filter((item) => item.status === "pass").length / items.length) * 100);
    return {
        ok: missing.length === 0,
        score,
        items,
        missing,
        warnings
    };
}
export function buildServiceAreaPageMatrix(input) {
    const services = input.services.map(normalizeMatrixEntity);
    const areas = input.areas.map(normalizeMatrixEntity);
    const basePath = normalizeBasePath(input.basePath || "/");
    const pathPattern = input.pathPattern || "{service}/{area}";
    const status = input.defaultStatus || "draft";
    const entries = [];
    for (const service of services) {
        for (const area of areas) {
            const id = `${service.id}:${area.id}`;
            const path = joinPath(basePath, applyPathPattern(pathPattern, service, area));
            entries.push({
                id,
                service,
                area,
                path,
                title: `${service.name} in ${area.name}`,
                description: `${service.name} landing page for ${area.name}.`,
                status
            });
        }
    }
    return {
        entries,
        services,
        areas,
        byService: groupEntries(entries, "service"),
        byArea: groupEntries(entries, "area"),
        total: entries.length
    };
}
export function slugify(value) {
    const slug = value
        .normalize("NFKD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/&/g, " and ")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
    return slug || "page";
}
function addIfPresent(target, key, value) {
    if (value !== undefined && value !== null && value !== "") {
        target[key] = value;
    }
}
function hasDefinedValue(input) {
    return Object.values(input).some((value) => value !== undefined && value !== null && value !== "");
}
function stripUndefined(input) {
    return Object.fromEntries(Object.entries(input).filter(([, value]) => value !== undefined));
}
function toPlaceSchema(input) {
    if (typeof input === "string") {
        return {
            "@type": "Place",
            name: input
        };
    }
    return {
        "@type": "Place",
        name: input.name,
        url: input.url,
        sameAs: input.sameAs
    };
}
function toServiceSchema(input) {
    if (typeof input === "string") {
        return {
            "@type": "Service",
            name: input
        };
    }
    return {
        "@type": "Service",
        name: input.name,
        url: input.url,
        sameAs: input.sameAs
    };
}
function lengthCheck(id, label, value, min, max) {
    if (!value) {
        return {
            id,
            label,
            status: "fail",
            message: `${label} is missing.`
        };
    }
    if (value.length < min) {
        return {
            id,
            label,
            status: "warn",
            message: `${label} is shorter than ${min} characters.`,
            value
        };
    }
    if (value.length > max) {
        return {
            id,
            label,
            status: "warn",
            message: `${label} is longer than ${max} characters.`,
            value
        };
    }
    return {
        id,
        label,
        status: "pass",
        message: `${label} length is in range.`,
        value
    };
}
function firstString(source, ...paths) {
    for (const path of paths) {
        const value = getPath(source, path);
        if (typeof value === "string" && value.trim()) {
            return value.trim();
        }
    }
    return undefined;
}
function firstBoolean(source, ...paths) {
    for (const path of paths) {
        const value = getPath(source, path);
        if (typeof value === "boolean") {
            return value;
        }
    }
    return undefined;
}
function getPath(source, path) {
    let current = source;
    for (const segment of path) {
        if (!isRecord(current) || !(segment in current)) {
            return undefined;
        }
        current = current[segment];
    }
    return current;
}
function isRecord(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}
function isAbsoluteHttpUrl(value) {
    return /^https?:\/\/[^\s]+$/i.test(value);
}
function normalizeMatrixEntity(input) {
    if (typeof input === "string") {
        const slug = slugify(input);
        return {
            id: slug,
            name: input,
            slug,
            priority: 0
        };
    }
    const slug = input.slug ? slugify(input.slug) : slugify(input.name);
    return {
        id: input.id || slug,
        name: input.name,
        slug,
        priority: input.priority || 0
    };
}
function normalizeBasePath(basePath) {
    if (!basePath || basePath === "/") {
        return "/";
    }
    return `/${basePath.replace(/^\/+|\/+$/g, "")}`;
}
function applyPathPattern(pattern, service, area) {
    return pattern.replace(/\{service\}/g, service.slug).replace(/\{area\}/g, area.slug);
}
function joinPath(basePath, childPath) {
    const cleanChild = childPath.replace(/^\/+|\/+$/g, "");
    if (basePath === "/") {
        return `/${cleanChild}`;
    }
    return `${basePath}/${cleanChild}`;
}
function groupEntries(entries, groupBy) {
    return entries.reduce((groups, entry) => {
        const key = entry[groupBy].id;
        const current = groups[key] || [];
        groups[key] = [...current, entry];
        return groups;
    }, {});
}
//# sourceMappingURL=schema.js.map