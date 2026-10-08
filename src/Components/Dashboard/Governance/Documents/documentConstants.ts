import { GovernanceDocumentCategory } from "@/types";
import { UploadDocumentFormValues } from "@/schemas/uploadDocument";

export const DOCUMENT_CATEGORY_CONFIG: Record<
  GovernanceDocumentCategory,
  { label: string; tagLabel: string }
> = {
  BY_LAWS: { label: "By-Laws & Covenants", tagLabel: "BY-LAWS" },
  SECURITY_RULES: { label: "Security Rules", tagLabel: "SECURITY RULES" },
  MEETING_MINUTES: { label: "Meeting Minutes", tagLabel: "MEETING MINUTES" },
};

export const DOCUMENT_CATEGORY_OPTIONS = (
  Object.keys(DOCUMENT_CATEGORY_CONFIG) as GovernanceDocumentCategory[]
).map((value) => ({ value, label: DOCUMENT_CATEGORY_CONFIG[value].label }));

export const DOCUMENT_FILTER_OPTIONS = [
  { value: "ALL", label: "All Categories" },
  ...DOCUMENT_CATEGORY_OPTIONS,
];

export const DOCUMENT_FORMAT_OPTIONS = [
  { value: "PDF", label: "PDF Document" },
  { value: "DOCX", label: "Word Document" },
  { value: "XLSX", label: "Excel Spreadsheet" },
];

export const UPLOAD_DOCUMENT_DEFAULT_VALUES: UploadDocumentFormValues = {
  title: "",
  category: "BY_LAWS",
  fileFormat: "PDF",
  fileSize: "1.8 MB",
};
