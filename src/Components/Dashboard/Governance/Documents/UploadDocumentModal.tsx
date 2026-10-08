import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormInput, FormSelect } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import {
  uploadDocumentSchema,
  UploadDocumentFormValues,
} from "@/schemas/uploadDocument";
import GovernanceModal from "../shared/GovernanceModal";
import GovernanceFieldLabel from "../shared/GovernanceFieldLabel";
import { ModalCancelButton, ModalSubmitButton } from "../shared/ModalButtons";
import { MODAL_FIELD_CLASS, MODAL_FORM_CLASS } from "../shared/governanceStyles";
import {
  DOCUMENT_CATEGORY_OPTIONS,
  DOCUMENT_FORMAT_OPTIONS,
  UPLOAD_DOCUMENT_DEFAULT_VALUES,
} from "./documentConstants";
// import { useUploadGovernanceDocumentMutation } from "@/redux/features/governance/governanceApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

const FORM_ID = "upload-document-form";

interface UploadDocumentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

const UploadDocumentModal: React.FC<UploadDocumentModalProps> = ({
  open,
  onOpenChange,
  onSuccess,
}) => {
  const form = useForm<UploadDocumentFormValues>({
    resolver: zodResolver(uploadDocumentSchema),
    defaultValues: UPLOAD_DOCUMENT_DEFAULT_VALUES,
  });

  // TODO: wire to useUploadGovernanceDocumentMutation once the endpoint exists.
  // The design collects metadata only; swap the file size field for <FormUpload> when the real file is uploaded.
  // const [uploadDocument] = useUploadGovernanceDocumentMutation();
  //
  // const onSubmit = async (values: UploadDocumentFormValues) => {
  //   const formData = new FormData();
  //   formData.append("data", JSON.stringify(values));
  //   const res = await tryCatchWrapper(
  //     uploadDocument,
  //     { body: formData },
  //     {
  //       toastLoadingMessage: "Uploading document...",
  //       toastSuccessMessage: "Document added to the library",
  //     }
  //   );
  //   if (res?.success) {
  //     handleOpenChange(false);
  //     onSuccess?.();
  //   }
  // };

  const handleOpenChange = (next: boolean) => {
    if (!next) form.reset();
    onOpenChange(next);
  };

  const onSubmit = () => {
    handleOpenChange(false);
    onSuccess?.();
  };

  return (
    <GovernanceModal
      open={open}
      onOpenChange={handleOpenChange}
      title="Upload Official Estate Document"
      footer={
        <>
          <ModalCancelButton onClick={() => handleOpenChange(false)} />
          <ModalSubmitButton formId={FORM_ID} disabled={form.formState.isSubmitting}>
            Upload to Library
          </ModalSubmitButton>
        </>
      }
    >
      <ReuseableForm id={FORM_ID} form={form} onSubmit={onSubmit} className={MODAL_FORM_CLASS}>
        <FormInput
          control={form.control}
          name="title"
          label={<GovernanceFieldLabel required>Document Title</GovernanceFieldLabel>}
          placeholder="e.g. 2026 Architectural Standards Handbook"
          inputClassName={MODAL_FIELD_CLASS}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormSelect
            control={form.control}
            name="category"
            label={<GovernanceFieldLabel>Category</GovernanceFieldLabel>}
            triggerClassName={MODAL_FIELD_CLASS}
          >
            {DOCUMENT_CATEGORY_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </FormSelect>

          <FormSelect
            control={form.control}
            name="fileFormat"
            label={<GovernanceFieldLabel>File Format</GovernanceFieldLabel>}
            triggerClassName={MODAL_FIELD_CLASS}
          >
            {DOCUMENT_FORMAT_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </FormSelect>
        </div>

        <FormInput
          control={form.control}
          name="fileSize"
          label={<GovernanceFieldLabel>Simulated File Size</GovernanceFieldLabel>}
          placeholder="1.8 MB"
          inputClassName={MODAL_FIELD_CLASS}
        />
      </ReuseableForm>
    </GovernanceModal>
  );
};

export default UploadDocumentModal;
