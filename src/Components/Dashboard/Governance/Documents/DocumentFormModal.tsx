import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Upload } from "lucide-react";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormInput, FormUpload } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { Skeleton } from "@/Components/ui/skeleton";
import {
  editDocumentSchema,
  GOVERNANCE_DOCUMENT_ACCEPT,
  GOVERNANCE_DOCUMENT_MAX_SIZE_MB,
  uploadDocumentSchema,
  UploadDocumentFormValues,
} from "@/schemas/uploadDocument";
import {
  useAddDocumentMutation,
  useGetDocumentLibraryDetailsQuery,
  useUpdateDocumentMutation,
} from "@/redux/features/governance/governanceApi";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import GovernanceModal from "../shared/GovernanceModal";
import GovernanceFieldLabel from "../shared/GovernanceFieldLabel";
import { ModalCancelButton, ModalSubmitButton } from "../shared/ModalButtons";
import { MODAL_FIELD_CLASS, MODAL_FORM_CLASS } from "../shared/governanceStyles";
import AttachmentPreviewLink from "../shared/AttachmentPreviewLink";
import { UPLOAD_DOCUMENT_DEFAULT_VALUES } from "./documentConstants";

const FORM_ID = "document-form";

interface DocumentFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Set to edit that document; leave out to add a new one. */
  documentId?: number | null;
  onSuccess?: () => void;
}

const DocumentFormModal: React.FC<DocumentFormModalProps> = ({
  open,
  onOpenChange,
  documentId,
  onSuccess,
}) => {
  const isEdit = documentId != null;

  const form = useForm<UploadDocumentFormValues>({
    resolver: zodResolver(isEdit ? editDocumentSchema : uploadDocumentSchema),
    defaultValues: UPLOAD_DOCUMENT_DEFAULT_VALUES,
  });

  // GET /v1/document-library/:id (edit only)
  const { data: detailsData, isFetching: isDetailsLoading } = useGetDocumentLibraryDetailsQuery(
    documentId ?? 0,
    { skip: !open || !isEdit, refetchOnMountOrArgChange: true }
  );
  const current = isEdit ? detailsData?.data : undefined;

  useEffect(() => {
    if (open && current) form.reset({ title: current.document_title, file: [] });
  }, [open, current, form]);

  const [addDocument, { isLoading: isAdding }] = useAddDocumentMutation();
  const [updateDocument, { isLoading: isUpdating }] = useUpdateDocumentMutation();
  const isSaving = isAdding || isUpdating;

  const handleOpenChange = (next: boolean) => {
    if (!next) {
      form.getValues("file").forEach(({ preview }) => URL.revokeObjectURL(preview));
      form.reset(UPLOAD_DOCUMENT_DEFAULT_VALUES);
    }
    onOpenChange(next);
  };

  // POST /v1/document-library, or POST /v1/document-library/:id with _method=PUT (form-data)
  const onSubmit = async (values: UploadDocumentFormValues) => {
    const formData = new FormData();
    formData.append("document_title", values.title.trim());
    if (values.file[0]) formData.append("attachment", values.file[0].file);

    let res;
    if (isEdit) {
      formData.append("_method", "PUT");
      res = await tryCatchWrapper(
        updateDocument,
        { params: { id: documentId }, body: formData },
        { toastLoadingMessage: "Saving document..." }
      );
    } else {
      res = await tryCatchWrapper(addDocument, { body: formData }, { toastLoadingMessage: "Uploading document..." });
    }

    if (res?.success) {
      handleOpenChange(false);
      onSuccess?.();
    }
  };

  return (
    <GovernanceModal
      open={open}
      onOpenChange={handleOpenChange}
      title={isEdit ? "Edit Library Document" : "Upload Official Estate Document"}
      footer={
        <>
          <ModalCancelButton onClick={() => handleOpenChange(false)} />
          <ModalSubmitButton formId={FORM_ID} disabled={isSaving || (isEdit && !current)}>
            {isSaving ? "Saving..." : isEdit ? "Save Changes" : "Upload to Library"}
          </ModalSubmitButton>
        </>
      }
    >
      {isEdit && !current && isDetailsLoading ? (
        <div className="space-y-5 py-1">
          <div className="space-y-2">
            <Skeleton className="h-4 w-32 bg-white/5" />
            <Skeleton className="h-11 w-full rounded-lg bg-white/5" />
          </div>
          <Skeleton className="h-14 w-full rounded-lg bg-white/5" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-40 bg-white/5" />
            <Skeleton className="h-36 w-full rounded-xl bg-white/5" />
          </div>
        </div>
      ) : (
        <ReuseableForm id={FORM_ID} form={form} onSubmit={onSubmit} className={MODAL_FORM_CLASS}>
          <FormInput
            control={form.control}
            name="title"
            label={<GovernanceFieldLabel required>Document Title</GovernanceFieldLabel>}
            placeholder="e.g. 2026 Architectural Standards Handbook"
            inputClassName={MODAL_FIELD_CLASS}
          />

          {current && (
            <AttachmentPreviewLink
              url={current.attachment}
              title={current.document_title}
              label="Current file:"
              iconClassName="text-[#8b7bff]"
            />
          )}

          <FormUpload
            control={form.control}
            name="file"
            label={
              <GovernanceFieldLabel required={!isEdit}>
                {isEdit ? "Replace File (optional)" : "Document File"}
              </GovernanceFieldLabel>
            }
            maxFiles={1}
            accept={GOVERNANCE_DOCUMENT_ACCEPT}
            maxSizeMB={GOVERNANCE_DOCUMENT_MAX_SIZE_MB}
            triggerClassName="h-[120px] w-full gap-0 rounded-lg border-[1.5px] border-dashed border-white/15 bg-[#0b1324] p-0 hover:border-[#5b3df5] hover:bg-[#0e1730] data-[dragging=true]:border-[#5b3df5]"
            itemClassName="w-full justify-start rounded-lg border-white/15 bg-[#0b1324] text-white"
            icon={<Upload className="mb-2 size-5 text-[#8b7bff]" strokeWidth={2.2} />}
            title={<span className="text-xs font-semibold text-white">Drop your document here or click to browse</span>}
            description={
              <span className="mt-1 text-[11px] text-slate-400">
                PDF, Word, Excel or image (up to {GOVERNANCE_DOCUMENT_MAX_SIZE_MB}MB)
              </span>
            }
          />
        </ReuseableForm>
      )}
    </GovernanceModal>
  );
};

export default DocumentFormModal;
