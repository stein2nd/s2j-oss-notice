export function pickSpdxPackageLicense(pkg: {
  licenseConcluded?: string;
  licenseDeclared?: string;
}): string | null {
  for (const field of [pkg.licenseConcluded, pkg.licenseDeclared]) {
    const trimmed = (field ?? "").trim();
    if (trimmed && trimmed !== "NOASSERTION" && trimmed !== "NONE") {
      return trimmed;
    }
  }
  return null;
}

export function formatSpdxCopyrightText(text: string | null | undefined): string | null {
  const trimmed = text?.trim();
  if (!trimmed || trimmed === "NOASSERTION" || trimmed === "NONE") {
    return null;
  }
  return trimmed;
}
