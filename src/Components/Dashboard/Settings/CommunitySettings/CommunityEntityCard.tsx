import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Building2 } from "lucide-react";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormInput } from "@/Components/ui/CustomUi/ReuseForm/Form";
import {
  communityEntitySchema,
  CommunityEntityFormValues,
} from "@/schemas/communityEntity";
import { ICommunitySettings } from "@/types";
import SettingsFieldLabel from "../SettingsFieldLabel";
import DevelopmentPhaseTags from "./DevelopmentPhaseTags";
// import { useUpdateCommunitySettingsMutation } from "@/redux/features/settings/settingsApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

const inputClassName =
  "bg-[#060b17]! border-white/15! text-white! text-[11px]! h-[35px]! py-0! rounded-lg! placeholder:text-slate-500!";

interface CommunityEntityCardProps {
  settings: ICommunitySettings;
}

const CommunityEntityCard: React.FC<CommunityEntityCardProps> = ({ settings }) => {
  const values = useMemo<CommunityEntityFormValues>(
    () => ({
      legalName: settings.legalName,
      parish: settings.parish,
      postalZone: settings.postalZone,
    }),
    [settings]
  );

  const form = useForm<CommunityEntityFormValues>({
    resolver: zodResolver(communityEntitySchema),
    values,
  });

  // TODO: the design has no Save control yet. Add one, then wire to useUpdateCommunitySettingsMutation
  // and pass onSubmit to <ReuseableForm>.
  // const [updateCommunitySettings] = useUpdateCommunitySettingsMutation();
  //
  // const onSubmit = async (formValues: CommunityEntityFormValues) => {
  //   await tryCatchWrapper(
  //     updateCommunitySettings,
  //     { body: formValues },
  //     {
  //       toastLoadingMessage: "Saving community information...",
  //       toastSuccessMessage: "Community information updated",
  //     }
  //   );
  // };

  return (
    <section className="rounded-2xl border border-white/10 bg-[#0c1322] p-5 shadow-sm">
      <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold tracking-tight text-white sm:text-base">
        <Building2 className="size-4 text-emerald-400" />
        Community Entity Information
      </h2>

      <ReuseableForm form={form} className="space-y-3">
        <FormInput
          control={form.control}
          name="legalName"
          label={<SettingsFieldLabel>Community Legal Name</SettingsFieldLabel>}
          placeholder="Enter community legal name"
          className="gap-0.5"
          inputClassName={inputClassName}
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <FormInput
            control={form.control}
            name="parish"
            label={<SettingsFieldLabel>Parish</SettingsFieldLabel>}
            placeholder="Enter parish"
            className="gap-0.5"
            inputClassName={inputClassName}
          />
          <FormInput
            control={form.control}
            name="postalZone"
            label={<SettingsFieldLabel>Postal Zone</SettingsFieldLabel>}
            placeholder="Enter postal zone"
            className="gap-0.5"
            inputClassName={inputClassName}
          />
        </div>

        <DevelopmentPhaseTags phases={settings.developmentPhases} />
      </ReuseableForm>
    </section>
  );
};

export default CommunityEntityCard;
