import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Upload } from "lucide-react";
import { toast } from "sonner";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormDatePicker, FormInput, FormSelect, FormUpload } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import { cn } from "@/lib/utils";
import { uploadHrDocumentSchema, UploadHrDocumentFormValues } from "@/schemas/payrollSchemas";
import PayrollModal from "../shared/PayrollModal";
import PayrollFieldLabel from "../shared/PayrollFieldLabel";
import { PAYROLL_EMPLOYEE_OPTIONS } from "../shared/payrollOptions";
import {
  PAYROLL_DATE_CLASS,
  PAYROLL_DATE_PLACEHOLDER_CLASS,
  PAYROLL_FIELD_CLASS,
  PAYROLL_FIELD_TONE_LG,
  PAYROLL_FORM_CLASS,
  PAYROLL_MODAL_CANCEL_CLASS,
  PAYROLL_MODAL_PRIMARY_CLASS,
  PAYROLL_SELECT_CLASS,
} from "../shared/payrollStyles";
// import { useUploadHrDocumentMutation } from "@/redux/features/payroll/payrollApi";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";

export const HR_DOCUMENT_CATEGORIES = [
  "Employment Contract",
  "Tax Documents",
  "Medical Certificate",
  "Training / Certification",
  "Statutory Card",
  "Disciplinary Record",
  "Other",
] as const;

const HR_DOCUMENT_ACCEPT = ".pdf,.png,.docx";
const HR_DOCUMENT_MAX_SIZE_MB = 25;

const FIELD_CLASS = cn(PAYROLL_FIELD_CLASS, PAYROLL_FIELD_TONE_LG, "px-[13px]!");
const SELECT_CLASS = cn(PAYROLL_SELECT_CLASS, PAYROLL_FIELD_TONE_LG, "px-[16px]! [&_svg]:size-[15px]!");
const DATE_CLASS = cn(PAYROLL_DATE_CLASS, PAYROLL_FIELD_TONE_LG, PAYROLL_DATE_PLACEHOLDER_CLASS, "px-[13px]!");
const LABEL_CLASS = "text-[12px] leading-[14px]";

const defaultValues = (employeeId?: string): UploadHrDocumentFormValues => ({
  targetEmployee: employeeId ?? PAYROLL_EMPLOYEE_OPTIONS[0]?.value ?? "",
  documentTitle: "",
  category: HR_DOCUMENT_CATEGORIES[0],
  expiryDate: undefined,
  file: [],
  notes: "",
});

interface UploadDocumentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Pre-selects the employee when opened from an employee profile. */
  employeeId?: string;
  onSuccess?: () => void;
}

const UploadDocumentModal: React.FC<UploadDocumentModalProps> = ({ open, onOpenChange, employeeId, onSuccess }) => {
  const form = useForm<UploadHrDocumentFormValues>({
    resolver: zodResolver(uploadHrDocumentSchema),
    defaultValues: defaultValues(employeeId),
  });

  useEffect(() => {
    if (open) form.reset(defaultValues(employeeId));
  }, [open, employeeId, form]);

  // TODO: enable once POST /admin/payroll/hr-documents accepts multipart uploads.
  /*
  const [uploadHrDocument] = useUploadHrDocumentMutation();

  const saveDocument = async (values: UploadHrDocumentFormValues) => {
    const formData = new FormData();
    formData.append("employeeId", values.targetEmployee);
    formData.append("title", values.documentTitle);
    formData.append("category", values.category);
    if (values.expiryDate) formData.append("expiryDate", values.expiryDate.toISOString());
    if (values.notes) formData.append("notes", values.notes);
    formData.append("file", values.file[0].file);

    const res = await tryCatchWrapper(uploadHrDocument, { body: formData }, {
      toastLoadingMessage: "Uploading HR document...",
      toastSuccessMessage: "Document uploaded to the employee file",
    });
    return Boolean(res?.success);
  };
  */
  const saveDocument = async (values: UploadHrDocumentFormValues) => {
    // Local fallback until the upload endpoint is live.
    console.info("HR document upload payload", { ...values, file: values.file.map((item) => item.file.name) });
    toast.success("Document uploaded to the employee file");
    return true;
  };

  const handleSave = form.handleSubmit(async (values) => {
    if (!(await saveDocument(values))) return;
    onSuccess?.();
    onOpenChange(false);
  });

  const footer = (
    <div className="flex w-full justify-end gap-[6px]">
      <button
        type="button"
        onClick={() => onOpenChange(false)}
        className={cn(PAYROLL_MODAL_CANCEL_CLASS, "h-[32px] w-[68px] border border-[#2b3b54] bg-[#1d2b41] px-0 font-semibold text-[#e9edf5]")}
      >
        Cancel
      </button>
      <button
        type="button"
        onClick={handleSave}
        disabled={form.formState.isSubmitting}
        className={cn(PAYROLL_MODAL_PRIMARY_CLASS, "h-[32px] w-[132px] gap-[8px] bg-[#00aa7c] px-0")}
      >
        <Check className="size-3.5 stroke-[3]" />
        Save &amp; Upload
      </button>
    </div>
  );

  const { control } = form;

  return (
    <PayrollModal
      open={open}
      onOpenChange={onOpenChange}
      title="Upload HR & Statutory Document"
      subtitle="Classify contract, tax, or medical records for community employee file."
      maxWidth="sm:max-w-[511px]"
      headerClassName="mx-[24px] pt-[30px] pb-[17px] [&_[data-slot=dialog-description]]:mt-[4px] [&_[data-slot=dialog-description]]:text-[12px] [&_[data-slot=dialog-description]]:leading-[14px] [&_[data-slot=dialog-description]]:text-[#768399]"
      titleClassName="text-[18px] leading-[24px]"
      closeButtonClassName="top-[23px] right-[25px] [&_svg:not([class*='size-'])]:size-[21px]"
      bodyClassName="px-[24px]"
      footerClassName="mx-[24px] pt-[14px] pb-[24px]"
      footer={footer}
    >
      <ReuseableForm form={form} className={cn(PAYROLL_FORM_CLASS, "space-y-[15px] pt-[18px] pb-[15px]")}>
        <FormSelect
          control={control}
          name="targetEmployee"
          label={<PayrollFieldLabel required className={LABEL_CLASS}>Target Employee</PayrollFieldLabel>}
          triggerClassName={SELECT_CLASS}
        >
          {PAYROLL_EMPLOYEE_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </FormSelect>

        <FormInput
          control={control}
          name="documentTitle"
          label={<PayrollFieldLabel required className={LABEL_CLASS}>Document Title</PayrollFieldLabel>}
          placeholder="e.g. Employment_Contract_FixedTerm_2026.pdf"
          inputClassName={FIELD_CLASS}
        />

        <div className="grid items-start gap-[15px] sm:grid-cols-2 sm:gap-x-[14px]">
          <FormSelect
            control={control}
            name="category"
            label={<PayrollFieldLabel required className={LABEL_CLASS}>Category</PayrollFieldLabel>}
            triggerClassName={SELECT_CLASS}
          >
            {HR_DOCUMENT_CATEGORIES.map((category) => (
              <SelectItem key={category} value={category}>
                {category}
              </SelectItem>
            ))}
          </FormSelect>
          <FormDatePicker
            control={control}
            name="expiryDate"
            label={<PayrollFieldLabel className={LABEL_CLASS}>Expiry Date (Optional)</PayrollFieldLabel>}
            placeholder="dd-----yyyy"
            formatString="dd-MMM-yyyy"
            disablePast
            showIcon={false}
            triggerClassName={DATE_CLASS}
          />
        </div>

        <FormUpload
          control={control}
          name="file"
          className="mt-[12px]!"
          maxFiles={1}
          accept={HR_DOCUMENT_ACCEPT}
          maxSizeMB={HR_DOCUMENT_MAX_SIZE_MB}
          triggerClassName="h-[130px] w-full gap-0 rounded-[10px] border-[1.5px] border-dashed border-[#33455f] bg-[#050a1d] p-0 pt-[6px] hover:border-[#00a878] hover:bg-[#071027] data-[dragging=true]:border-[#00a878]"
          itemClassName="w-full justify-start rounded-[8px] border-[#28354d] bg-[#04091d] text-[#efeff1]"
          icon={<Upload className="mb-[13px] size-[23px] text-[#00dca1]" strokeWidth={2.2} />}
          title={<span className="text-[12px] font-semibold leading-[15px] text-[#f6f8ff]">Drop PDF, PNG, or DOCX file here</span>}
          description={
            <span className="mt-[8px] text-[10px] leading-[12px] text-[#6f7c92]">
              Supports encrypted file uploads up to {HR_DOCUMENT_MAX_SIZE_MB}MB
            </span>
          }
        />
      </ReuseableForm>
    </PayrollModal>
  );
};

export default UploadDocumentModal;
