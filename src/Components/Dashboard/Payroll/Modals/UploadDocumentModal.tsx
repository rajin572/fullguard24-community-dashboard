import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Upload, X, Check } from "lucide-react";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import {
  FormInput,
  FormSelect,
  FormDatePicker,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { SelectItem } from "@/Components/ui/select";
import { uploadHrDocumentSchema, UploadHrDocumentFormValues } from "@/schemas/payrollSchemas";
// import { useUploadHrDocumentMutation } from "@/redux/features/payroll/payrollApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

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
  const form = useForm<UploadHrDocumentFormValues>({
    resolver: zodResolver(uploadHrDocumentSchema),
    defaultValues: {
      targetEmployee: "Marsha Campbell (PPV1-EMP-001) • Community General Manager",
      documentTitle: "",
      category: "Employment Contract",
      expiryDate: undefined,
    },
  });

  // TODO: wire to useUploadHrDocumentMutation once the endpoint exists.
  /*
  const [uploadDoc, { isLoading }] = useUploadHrDocumentMutation();

  const onSubmit = async (values: UploadHrDocumentFormValues) => {
    const formData = new FormData();
    formData.append("targetEmployee", values.targetEmployee);
    formData.append("documentTitle", values.documentTitle);
    formData.append("category", values.category);
    if (values.expiryDate) {
      formData.append("expiryDate", String(values.expiryDate));
    }

    const res = await tryCatchWrapper(
      uploadDoc,
      { body: formData },
      {
        toastLoadingMessage: "Uploading HR document...",
        toastSuccessMessage: "Document uploaded successfully",
      }
    );
    if (res?.success) {
      form.reset();
      onOpenChange(false);
      onSuccess?.();
    }
  };
  */

  const onSubmit = (_values: UploadHrDocumentFormValues) => {
    // Design phase local fallback
    form.reset();
    onOpenChange(false);
    onSuccess?.();
  };

  return (
    <ReuseableModal
      open={open}
      onOpenChange={onOpenChange}
      title=""
      className="bg-[#0c1322] border-white/10 text-white max-w-lg p-6 sm:p-7 rounded-2xl max-h-[90vh]"
      showCloseButton={false}
      headerClassName="hidden"
      bodyClassName="py-0 px-0 overflow-y-auto"
    >
      <div className="flex flex-col gap-5">
        {/* Modal Header */}
        <div className="flex items-start justify-between border-b border-white/10 pb-4">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
              Upload HR &amp; Statutory Document
            </h2>
            <p className="text-xs text-[#9fb3cf] mt-0.5">
              Classify contract, tax, or medical records for community employee file.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="p-1 rounded-lg text-[#9fb3cf] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Reuseable Form */}
        <ReuseableForm form={form} onSubmit={onSubmit} className="space-y-4">
          {/* Target Employee */}
          <FormSelect
            control={form.control}
            name="targetEmployee"
            label={<span className="text-xs font-semibold text-white">Target Employee *</span>}
            triggerClassName="bg-[#080d19]! border-white/10! text-white! text-xs! h-10! py-2!"
          >
            <SelectItem value="Marsha Campbell (PPV1-EMP-001) • Community General Manager">
              Marsha Campbell (PPV1-EMP-001) • Community General Manager
            </SelectItem>
            <SelectItem value="Dwayne Richards (PPV1-EMP-002) • Head Groundsman">
              Dwayne &quot;Tallman&quot; Richards (PPV1-EMP-002) • Head Groundsman
            </SelectItem>
            <SelectItem value="Paulette Tomlinson (PPV1-EMP-003) • Senior Admin">
              Paulette Tomlinson (PPV1-EMP-003) • Senior Admin
            </SelectItem>
            <SelectItem value="Leroy Sterling (PPV1-EMP-004) • Facilities Technician">
              Leroy Sterling (PPV1-EMP-004) • Facilities Technician
            </SelectItem>
            <SelectItem value="Shanique Edwards (PPV1-EMP-005) • Clubhouse Custodian">
              Shanique Edwards (PPV1-EMP-005) • Clubhouse Custodian
            </SelectItem>
          </FormSelect>

          {/* Document Title */}
          <FormInput
            control={form.control}
            name="documentTitle"
            label={<span className="text-xs font-semibold text-white">Document Title *</span>}
            placeholder="e.g. Employment_Contract_FixedTerm_2026.pdf"
            inputClassName="bg-[#080d19]! border-white/10! text-white! placeholder:text-[#9fb3cf]/40! text-xs! h-10! py-2!"
          />

          {/* 2-Column: Category & Expiry Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <FormSelect
              control={form.control}
              name="category"
              label={<span className="text-xs font-semibold text-white">Category *</span>}
              triggerClassName="bg-[#080d19]! border-white/10! text-white! text-xs! h-10! py-2!"
            >
              <SelectItem value="Employment Contract">Employment Contract</SelectItem>
              <SelectItem value="Tax Documents">Tax Documents</SelectItem>
              <SelectItem value="Medical Certificate">Medical Certificate</SelectItem>
              <SelectItem value="Training / Cert">Training / Cert</SelectItem>
              <SelectItem value="Statutory Card">Statutory Card</SelectItem>
              <SelectItem value="Other">Other</SelectItem>
            </FormSelect>

            <FormDatePicker
              control={form.control}
              name="expiryDate"
              label={<span className="text-xs font-semibold text-white">Expiry Date (Optional)</span>}
              placeholder="dd-mm-yyyy"
              triggerClassName="bg-[#080d19]! border-white/10! text-white! text-xs! h-10! py-2!"
            />
          </div>

          {/* Upload Drop Zone */}
          <div className="border-2 border-dashed border-white/10 hover:border-emerald-500/50 rounded-2xl p-6 text-center bg-[#080d19]/60 transition-colors cursor-pointer group flex flex-col items-center justify-center gap-2">
            <div className="size-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-[#00c57e] flex items-center justify-center group-hover:scale-105 transition-transform">
              <Upload className="size-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-white">
                Drop PDF, PNG, or DOCX file here
              </p>
              <p className="text-[11px] text-[#9fb3cf]/70 mt-0.5">
                Supports encrypted file uploads up to 25MB
              </p>
            </div>
          </div>

          {/* Modal Actions */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/10">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs px-4 py-2.5 rounded-xl transition-colors font-medium cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-[#00c57e] hover:bg-[#059669] text-white text-xs px-5 py-2.5 rounded-xl transition-all font-semibold flex items-center gap-1.5 cursor-pointer shadow-md shadow-emerald-950/40"
            >
              <Check className="size-3.5 stroke-[3]" />
              <span>Save &amp; Upload</span>
            </button>
          </div>
        </ReuseableForm>
      </div>
    </ReuseableModal>
  );
};

export default UploadDocumentModal;

