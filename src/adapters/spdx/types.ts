export type SpdxRelationship = {
  spdxElementId?: string;
  relatedSpdxElement?: string;
  relationshipType?: string;
};

export type SpdxPackage = {
  SPDXID?: string;
  name?: string;
  versionInfo?: string;
  licenseConcluded?: string;
  licenseDeclared?: string;
  copyrightText?: string;
  downloadLocation?: string;
  homepage?: string;
  description?: string;
  externalRefs?: Array<{ referenceType?: string; referenceLocator?: string }>;
};

export type SpdxExtractedLicensingInfo = {
  licenseId: string;
  name?: string;
  extractText?: string;
};

export type SpdxDocument = {
  spdxVersion?: string;
  name?: string;
  packages?: SpdxPackage[];
  relationships?: SpdxRelationship[];
  hasExtractedLicensingInfos?: SpdxExtractedLicensingInfo[];
};
