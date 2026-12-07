import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Upload } from "lucide-react";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormInput, FormUpload } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { uploadElectionDocumentSchema, UploadElectionDocumentFormValues } from "@/schemas/addCandidate";
import { GOVERNANCE_DOCUMENT_ACCEPT, GOVERNANCE_DOCUMENT_MAX_SIZE_MB } from "@/schemas/uploadDocument";
import { useUploadElectionDocumentMutation } from "@/redux/features/governance/governanceApi";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import GovernanceModal from "../shared/GovernanceModal";
import GovernanceFieldLabel from "../shared/GovernanceFieldLabel";
import { ModalCancelButton, ModalSubmitButton } from "../shared/ModalButtons";
import { MODAL_FIELD_CLASS, MODAL_FORM_CLASS } from "../shared/governanceStyles";
import { formatFileSize } from "./electionConstants";

const FORM_ID = "upload-election-document-form";
const DEFAULT_VALUES: UploadElectionDocumentFormValues = { title: "", file: [] };

interface UploadElectionDocumentModalProps {
  electionId: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const UploadElectionDocumentModal: React.FC<UploadElectionDocumentModalProps> = ({ electionId, open, onOpenChange }) => {
  const form = useForm<UploadElectionDocumentFormValues>({
    resolver: zodResolver(uploadElectionDocumentSchema),
    defaultValues: DEFAULT_VALUES,
  });
  const [uploadDocument, { isLoading }] = useUploadElectionDocumentMutation();

  const handleOpenChange = (next: boolean) => {
    if (!next) {
      form.getValues("file").forEach(({ preview }) => URL.revokeObjectURL(preview));
      form.reset(DEFAULT_VALUES);
    }
    onOpenChange(next);
  };

  // POST /v1/community/elections/:id/documents (form-data: title, file, file_size)
  const onSubmit = async (values: UploadElectionDocumentFormValues) => {
    const { file } = values.file[0];
    const formData = new FormData();
    formData.append("title", values.title.trim());
    formData.append("file", file);
    formData.append("file_size", formatFileSize(file.size));
    const res = await tryCatchWrapper(
      uploadDocument,
      { params: { id: electionId }, body: formData },
      { toastLoadingMessage: "Uploading document..." }
    );
    if (res?.success) handleOpenChange(false);
  };

  return (
    <GovernanceModal
      open={open}
      onOpenChange={handleOpenChange}
      title="Upload Election Document"
      footer={
        <>
          <ModalCancelButton onClick={() => handleOpenChange(false)} />
          <ModalSubmitButton formId={FORM_ID} disabled={isLoading}>
            {isLoading ? "Uploading..." : "Upload Document"}
          </ModalSubmitButton>
        </>
      }
    >
      <ReuseableForm id={FORM_ID} form={form} onSubmit={onSubmit} className={MODAL_FORM_CLASS}>
        <FormInput
          control={form.control}
          name="title"
          label={<GovernanceFieldLabel required>Document Title</GovernanceFieldLabel>}
          placeholder="e.g. Election Rules & Voter Eligibility"
          inputClassName={MODAL_FIELD_CLASS}
        />
        <FormUpload
          control={form.control}
          name="file"
          label={<GovernanceFieldLabel required>Document File</GovernanceFieldLabel>}
          maxFiles={1}
          accept={GOVERNANCE_DOCUMENT_ACCEPT}
          maxSizeMB={GOVERNANCE_DOCUMENT_MAX_SIZE_MB}
          triggerClassName="h-[110px] w-full gap-0 rounded-lg border-[1.5px] border-dashed border-white/15 bg-[#0b1324] p-0 hover:border-[#5b3df5] hover:bg-[#0e1730] data-[dragging=true]:border-[#5b3df5]"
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
    </GovernanceModal>
  );
};

export default UploadElectionDocumentModal;
