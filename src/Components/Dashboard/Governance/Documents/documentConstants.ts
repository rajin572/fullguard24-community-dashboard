import { UploadDocumentFormValues } from "@/schemas/uploadDocument";

export const UPLOAD_DOCUMENT_DEFAULT_VALUES: UploadDocumentFormValues = {
  title: "",
  file: [],
};

/** Last part of an attachment URL: "6b159ac251767_fc08015463.webp". */
export const attachmentFileName = (url: string | null | undefined) => {
  if (!url) return "";
  const last = url.split("?")[0].split("/").pop() ?? url;
  try {
    return decodeURIComponent(last);
  } catch {
    return last;
  }
};
