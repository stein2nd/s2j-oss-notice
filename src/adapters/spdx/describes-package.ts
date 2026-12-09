import type { SpdxDocument, SpdxPackage } from "./types.js";

export function resolveDescribesPackageName(doc: SpdxDocument): string | null {
  const packages = doc.packages ?? [];
  const byId = new Map<string, SpdxPackage>();
  for (const pkg of packages) {
    const id = pkg.SPDXID?.trim();
    if (id) {
      byId.set(id, pkg);
    }
  }

  for (const rel of doc.relationships ?? []) {
    if (rel.relationshipType?.toUpperCase() !== "DESCRIBES") {
      continue;
    }
    const target = rel.relatedSpdxElement?.trim();
    if (!target) {
      continue;
    }
    const name = byId.get(target)?.name?.trim();
    if (name) {
      return name;
    }
  }

  return null;
}
