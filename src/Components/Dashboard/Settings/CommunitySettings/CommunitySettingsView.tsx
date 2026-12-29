import { useEffect, useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import dayjs from "dayjs";
import { Building2, Layers, Plus, ShieldCheck, UserRound, X } from "lucide-react";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormInput } from "@/Components/ui/CustomUi/ReuseForm/Form";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { useCanManage } from "@/hooks/usePermissions";
import { cn } from "@/lib/utils";
import { useGetMeQuery } from "@/redux/features/auth/authApi";
import { useUpdateCommunityMutation } from "@/redux/features/settings/settingsApi";
import { communitySettingsSchema, CommunitySettingsFormValues } from "@/schemas/communitySettings";
import { IMeCommunity, IMeResponse } from "@/types";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import SettingsFieldLabel from "../SettingsFieldLabel";
import { SETTINGS_FIELD_CLASS } from "../settingsConstants";

const FORM_ID = "community-settings-form";
const CARD = "rounded-2xl border border-white/10 bg-[#0c1322] p-5 shadow-sm";
const SECTION_TITLE = "flex items-center gap-2 text-sm font-semibold tracking-tight text-white";

type TextFieldName = Exclude<keyof CommunitySettingsFormValues, "phases">;

const toFormValues = (user: IMeResponse["data"], community: IMeCommunity): CommunitySettingsFormValues => ({
  adminFirstName: user.first_name ?? "",
  adminLastName: user.last_name ?? "",
  adminPhone: user.phone ?? "",
  communityName: community.name ?? "",
  legalEntityName: community.legal_entity_name ?? "",
  classificationType: community.classification_type ?? "",
  parish: community.parish ?? "",
  city: community.city ?? "",
  streetAddress: community.street_address ?? "",
  officialEmail: community.official_email ?? "",
  officePhone: community.office_phone ?? "",
  phases: (community.phases ?? []).map((value) => ({ value })),
});

/** Form-data for POST /v1/communities/:id. */
const buildCommunityFormData = (values: CommunitySettingsFormValues) => {
  const formData = new FormData();
  formData.append("admin_first_name", values.adminFirstName.trim());
  formData.append("admin_last_name", values.adminLastName.trim());
  formData.append("admin_phone", values.adminPhone.trim());
  formData.append("community_name", values.communityName.trim());
  formData.append("legal_entity_name", values.legalEntityName.trim());
  formData.append("classification_type", values.classificationType.trim());
  formData.append("parish", values.parish.trim());
  formData.append("city", values.city.trim());
  formData.append("street_address", values.streetAddress.trim());
  formData.append("official_email", values.officialEmail.trim());
  formData.append("office_phone", values.officePhone.trim());
  values.phases.forEach((phase) => formData.append("phases[]", phase.value.trim()));
  formData.append("_method", "PUT");
  return formData;
};

const formatDay = (value: string | null | undefined) => (value ? dayjs(value.slice(0, 10)).format("MMM D, YYYY") : "—");

const ReadOnlyItem: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div className="flex items-start justify-between gap-4 border-b border-white/5 py-2.5 last:border-b-0">
    <span className="text-[11px] text-slate-400">{label}</span>
    <span className="text-right text-xs font-semibold text-white">{children}</span>
  </div>
);

const Chip: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <span
    className={cn(
      "inline-flex items-center gap-1 rounded-md border border-indigo-400/40 bg-indigo-500/10 px-2 py-0.5 text-[11px] text-indigo-200",
      className
    )}
  >
    {children}
  </span>
);

/**
 * Community details from GET /v1/auth/me (data.community). Only the fields
 * POST /v1/communities/:id accepts can be edited; the rest is shown read-only.
 */
const CommunitySettingsView: React.FC = () => {
  const canManage = useCanManage();
  const { data, isLoading, isError } = useGetMeQuery();
  const user = data?.data;
  const community = user?.community ?? null;
  // The admin fields are the community admin's own name and phone, so only they can edit here.
  const canEdit = canManage && user?.user_type === "community_admin";

  const form = useForm<CommunitySettingsFormValues>({
    resolver: zodResolver(communitySettingsSchema),
    defaultValues: user && community ? toFormValues(user, community) : undefined,
  });
  const phases = useFieldArray({ control: form.control, name: "phases" });
  const [newPhase, setNewPhase] = useState("");
  const [updateCommunity] = useUpdateCommunityMutation();

  // Refill whenever /auth/me brings new data (first load, and after a save).
  useEffect(() => {
    if (user && community) form.reset(toFormValues(user, community));
  }, [user, community, form]);

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <SpinLoader />
      </div>
    );
  }

  if (isError || !user || !community) {
    return (
      <div className="py-16 text-center text-sm text-slate-400">
        {isError ? "Couldn't load the community details." : "No community is linked to this account."}
      </div>
    );
  }

  const addPhase = () => {
    const value = newPhase.trim();
    if (!value) return;
    phases.append({ value }, { shouldFocus: false });
    setNewPhase("");
    form.trigger("phases");
  };

  const onSubmit = async (values: CommunitySettingsFormValues) => {
    const res = await tryCatchWrapper(
      updateCommunity,
      { params: { id: community.id }, body: buildCommunityFormData(values) },
      { toastLoadingMessage: "Saving community settings..." }
    );
    if (res?.success) form.reset(values);
  };

  const field = (name: TextFieldName, label: string, placeholder: string, type = "text") => (
    <FormInput
      control={form.control}
      name={name}
      type={type}
      label={<SettingsFieldLabel bold={false}>{label}</SettingsFieldLabel>}
      placeholder={placeholder}
      disabled={!canEdit}
      className="gap-1"
      inputClassName={cn(SETTINGS_FIELD_CLASS, !canEdit && "opacity-70")}
    />
  );

  const phasesError = form.formState.errors.phases?.message ?? form.formState.errors.phases?.root?.message;
  const gatehouses = community.active_gatehouses ?? [];
  const isDirty = form.formState.isDirty;

  return (
    <div className="space-y-5">
      <section className={cn(CARD, "flex flex-col justify-between gap-4 lg:flex-row lg:items-center")}>
        <div className="flex items-start gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-emerald-400/30 bg-emerald-400/10">
            <Building2 className="size-5 text-emerald-400" />
          </span>
          <div className="min-w-0">
            <h2 className="text-base font-bold tracking-tight text-white sm:text-lg">{community.name}</h2>
            <p className="text-xs text-slate-400">
              {[community.legal_entity_name, community.classification_type].filter(Boolean).join(" · ") || "—"}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-[11px]">
          {community.subscription_tier && (
            <Chip className="border-cyan-400/40 bg-cyan-400/10 text-cyan-200">{community.subscription_tier}</Chip>
          )}
          <Chip className="border-white/15 bg-white/5 text-slate-300">
            Contract {formatDay(community.contract_start)} – {formatDay(community.contract_end)}
          </Chip>
        </div>
      </section>

      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-3">
        <ReuseableForm id={FORM_ID} form={form} onSubmit={onSubmit} className="space-y-5 xl:col-span-2">
          <section className={cn(CARD, "space-y-4")}>
            <h3 className={SECTION_TITLE}>
              <Building2 className="size-4 text-emerald-400" />
              Community Profile
            </h3>
            <div className="grid grid-cols-1 items-start gap-3 sm:grid-cols-2">
              {field("communityName", "Community Name", "e.g. Palm Grove Village")}
              {field("legalEntityName", "Legal Entity Name", "e.g. Palm Grove Executive Ltd")}
              {field("classificationType", "Classification Type", "e.g. Gated Residential Estate")}
              {field("parish", "Parish", "e.g. St. Catherine")}
              {field("city", "City", "e.g. Spanish Town")}
              {field("streetAddress", "Street Address", "e.g. 12 Main Road")}
              {field("officialEmail", "Official Email", "e.g. office@community.com", "email")}
              {field("officePhone", "Office Phone", "e.g. 876-555-0100", "tel")}
            </div>
          </section>

          <section className={cn(CARD, "space-y-4")}>
            <h3 className={SECTION_TITLE}>
              <UserRound className="size-4 text-indigo-400" />
              Community Admin
            </h3>
            <div className="grid grid-cols-1 items-start gap-3 sm:grid-cols-2">
              {field("adminFirstName", "First Name", "e.g. Don")}
              {field("adminLastName", "Last Name", "e.g. Casper")}
              {field("adminPhone", "Phone", "e.g. 876-555-0100", "tel")}
              <div className="flex flex-col gap-1">
                <SettingsFieldLabel bold={false}>Email (login)</SettingsFieldLabel>
                <Input value={user.email} disabled className={cn(SETTINGS_FIELD_CLASS, "opacity-70")} />
              </div>
            </div>
          </section>

          <section className={cn(CARD, "space-y-3")}>
            <div>
              <h3 className={SECTION_TITLE}>
                <Layers className="size-4 text-amber-400" />
                Phases
              </h3>
              <p className="mt-1 text-[11px] text-slate-400">
                Every phase select in the dashboard (residents, notices) uses this list.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {phases.fields.length === 0 && <span className="text-xs text-slate-500">No phases yet.</span>}
              {phases.fields.map((phase, index) => (
                <Chip key={phase.id} className="border-amber-500/50 bg-amber-900/40 px-2.5 py-1 text-xs text-amber-200">
                  {form.watch(`phases.${index}.value`)}
                  {canEdit && (
                    <button
                      type="button"
                      aria-label={`Remove ${form.watch(`phases.${index}.value`)}`}
                      onClick={() => {
                        phases.remove(index);
                        form.trigger("phases");
                      }}
                      className="cursor-pointer hover:text-white"
                    >
                      <X className="size-3" />
                    </button>
                  )}
                </Chip>
              ))}
            </div>
            {canEdit && (
              <div className="flex max-w-sm gap-2">
                <Input
                  value={newPhase}
                  onChange={(event) => setNewPhase(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      addPhase();
                    }
                  }}
                  placeholder="e.g. Phase 4"
                  aria-label="New phase"
                  className={SETTINGS_FIELD_CLASS}
                />
                <Button
                  type="button"
                  onClick={addPhase}
                  disabled={!newPhase.trim()}
                  className="h-[36px] shrink-0 rounded-lg bg-[#1e293b] px-3 text-xs font-semibold text-white hover:bg-[#334155]"
                >
                  <Plus className="size-3.5" />
                  Add
                </Button>
              </div>
            )}
            {phasesError && <p className="text-xs text-red-400">{phasesError}</p>}
          </section>

          {canEdit ? (
            <div className="flex items-center justify-end gap-2">
              <Button
                type="button"
                variant="ghost"
                disabled={!isDirty || form.formState.isSubmitting}
                onClick={() => form.reset(toFormValues(user, community))}
                className="h-9 px-3 text-xs font-normal text-slate-300! hover:bg-transparent hover:text-white!"
              >
                Discard Changes
              </Button>
              <Button
                type="submit"
                form={FORM_ID}
                disabled={!isDirty || form.formState.isSubmitting}
                className="h-9 rounded-xl bg-[#5b3df5] px-5 text-xs font-semibold text-white hover:bg-[#4c2fe0]"
              >
                Save Changes
              </Button>
            </div>
          ) : (
            <p className="text-right text-[11px] text-slate-500">Only the community admin can change these details.</p>
          )}
        </ReuseableForm>

        <section className={CARD}>
          <h3 className={cn(SECTION_TITLE, "mb-2")}>
            <ShieldCheck className="size-4 text-cyan-400" />
            Operations &amp; Security
          </h3>
          <p className="mb-2 text-[11px] text-slate-500">Set by Gemini Secure. Contact support to change these.</p>
          <ReadOnlyItem label="Total Lots">{community.total_lots ?? "—"}</ReadOnlyItem>
          <ReadOnlyItem label="Registered Lots">{community.registered_lots_count ?? "—"}</ReadOnlyItem>
          <ReadOnlyItem label="Minimum Guard Arming">{community.minimum_guard_arming || "—"}</ReadOnlyItem>
          <ReadOnlyItem label="Anti-Sleep Check">
            {community.anti_sleep_time != null && community.anti_sleep_time !== "" ? `Every ${community.anti_sleep_time} min` : "—"}
          </ReadOnlyItem>
          <ReadOnlyItem label="GPS Buffer">
            {community.gps_buffer_meters != null ? `${community.gps_buffer_meters} m` : "—"}
          </ReadOnlyItem>
          <ReadOnlyItem label="Boundary Points">{community.boundary_polygon?.length ?? 0}</ReadOnlyItem>
          <ReadOnlyItem label="Standing Order Version">
            {community.active_standing_order_version ? `v${community.active_standing_order_version}` : "—"}
          </ReadOnlyItem>
          <div className="pt-3">
            <span className="text-[11px] text-slate-400">Active Gatehouses</span>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {gatehouses.length ? gatehouses.map((gate) => <Chip key={gate}>{gate}</Chip>) : <span className="text-xs text-slate-500">—</span>}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default CommunitySettingsView;
