import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import ReuseableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseableForm from "@/Components/ui/CustomUi/ReuseForm/ReuseableForm";
import { FormSelect } from "@/Components/ui/CustomUi/ReuseForm/Form";
import Tag from "@/Components/ui/CustomUi/ReuseTag";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { SelectItem } from "@/Components/ui/select";
import { Button } from "@/Components/ui/button";
import { useCanManage } from "@/hooks/usePermissions";
import {
  useGetRoleUserDetailsQuery,
  useGetRolesQuery,
  useUpdateUserRoleMutation,
} from "@/redux/features/settings/settingsApi";
import { changeUserRoleSchema, ChangeUserRoleFormValues } from "@/schemas/rolePermissions";
import { formatDate, formetDateAndTime } from "@/utils/dateFormet";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import SettingsFieldLabel from "../SettingsFieldLabel";
import {
  roleModules,
  roleUserName,
  SETTINGS_FIELD_CLASS,
  SETTINGS_MODAL_PROPS,
} from "../settingsConstants";
import RoleUserAvatar from "./RoleUserAvatar";
import RoleUserStatusTag from "./RoleUserStatusTag";

const FORM_ID = "change-user-role-form";

const InfoItem: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div className="min-w-0">
    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">{label}</p>
    <div className="mt-0.5 truncate text-xs text-slate-200">{children}</div>
  </div>
);

interface RoleUserDetailModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  userId: number | null;
}

const RoleUserDetailModal: React.FC<RoleUserDetailModalProps> = ({ open, onOpenChange, userId }) => {
  const canManage = useCanManage();
  const form = useForm<ChangeUserRoleFormValues>({
    resolver: zodResolver(changeUserRoleSchema),
    defaultValues: { roleId: "" },
  });
  // The role select mounts only once it holds the user's role (a Radix
  // select mounted mid-reset clears itself).
  const [prefilledId, setPrefilledId] = useState<number | null>(null);

  // GET /v1/role-users/:id
  const { data, isFetching, isError } = useGetRoleUserDetailsQuery(userId ?? 0, {
    skip: !open || userId == null,
    refetchOnMountOrArgChange: true,
  });
  const user = data?.data;

  const { data: rolesData, isFetching: isRolesFetching } = useGetRolesQuery(undefined, {
    skip: !open || !canManage,
  });
  const roles = rolesData?.data ?? [];

  const [updateUserRole] = useUpdateUserRoleMutation();

  useEffect(() => {
    if (!open) {
      form.reset({ roleId: "" });
      setPrefilledId(null);
      return;
    }
    if (user && !isFetching && user.id === userId) {
      form.reset({ roleId: user.role_id != null ? String(user.role_id) : "" });
      setPrefilledId(user.id);
    }
  }, [open, user, isFetching, userId, form]);

  const selectedRoleId = form.watch("roleId");
  const isUnchanged = user != null && selectedRoleId === String(user.role_id ?? "");

  // POST /v1/role-users/:id/role — form-data: role_id, _method=PUT
  const onSubmit = async (values: ChangeUserRoleFormValues) => {
    if (!user) return;
    const body = new FormData();
    body.append("_method", "PUT");
    body.append("role_id", values.roleId);
    const res = await tryCatchWrapper(
      updateUserRole,
      { params: { id: user.id }, body },
      { toastLoadingMessage: "Updating role..." }
    );
    if (res?.success) onOpenChange(false);
  };

  const renderBody = () => {
    if (isFetching && !user) {
      return (
        <div className="flex justify-center py-16">
          <SpinLoader />
        </div>
      );
    }
    if (isError || !user) {
      return <p className="py-10 text-center text-sm text-slate-400">Couldn't load this user.</p>;
    }

    const name = roleUserName(user);
    const modules = roleModules(user.role?.permissions ?? []);

    return (
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <RoleUserAvatar name={name} src={user.avatar} className="size-11" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-white">{name}</p>
            <p className="truncate text-[11px] text-slate-400">{user.email}</p>
          </div>
          <RoleUserStatusTag status={user.status} />
        </div>

        <div className="grid grid-cols-2 gap-3 rounded-xl border border-white/10 bg-[#080d19] p-3.5">
          <InfoItem label="Phone">{user.phone || "—"}</InfoItem>
          <InfoItem label="Account Type">
            <span className="capitalize">{user.user_type.replace(/_/g, " ")}</span>
          </InfoItem>
          <InfoItem label="Added">{formatDate(user.created_at)}</InfoItem>
          <InfoItem label="Last Login">
            {user.last_login_at ? formetDateAndTime(user.last_login_at) : "Never"}
          </InfoItem>
        </div>

        <div className="space-y-2 rounded-xl border border-white/10 bg-[#080d19] p-3.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Current Role</p>
            <span className="text-xs font-semibold text-white">{user.role?.name ?? "No role"}</span>
          </div>
          {modules.length > 0 ? (
            <div className="flex flex-wrap gap-1">
              {modules.map((module) => (
                <Tag
                  key={module.key}
                  className="rounded-md border border-indigo-400/40 bg-indigo-500/10 px-2 py-0.5 text-[10px] text-indigo-200"
                >
                  {module.label}
                </Tag>
              ))}
            </div>
          ) : (
            <p className="text-[11px] text-slate-500">This role gives no dashboard pages.</p>
          )}
        </div>

        {canManage && prefilledId === user.id && (
          <ReuseableForm id={FORM_ID} form={form} onSubmit={onSubmit}>
            <FormSelect
              control={form.control}
              name="roleId"
              label={<SettingsFieldLabel bold={false}>Change Role</SettingsFieldLabel>}
              placeholder={isRolesFetching ? "Loading roles..." : "Select a role"}
              disabled={isRolesFetching || roles.length === 0}
              className="gap-1"
              triggerClassName={SETTINGS_FIELD_CLASS}
            >
              {roles.map((role) => (
                <SelectItem key={role.id} value={String(role.id)}>
                  {role.name}
                </SelectItem>
              ))}
            </FormSelect>
          </ReuseableForm>
        )}
      </div>
    );
  };

  return (
    <ReuseableModal
      open={open}
      onOpenChange={onOpenChange}
      title="Community User Details"
      maxWidth="sm:max-w-[480px]"
      {...SETTINGS_MODAL_PROPS}
      footer={
        <>
          <Button
            type="button"
            variant="ghost"
            onClick={() => onOpenChange(false)}
            className="h-9 px-3 text-[11px] font-normal text-slate-300! hover:bg-transparent hover:text-white!"
          >
            Close
          </Button>
          {canManage && user && (
            <Button
              type="submit"
              form={FORM_ID}
              disabled={isUnchanged || prefilledId !== user.id || form.formState.isSubmitting}
              className="h-9 rounded-lg bg-[#5b3df5] px-4 text-[11px] font-semibold text-white hover:bg-[#4c2fe0]"
            >
              Save Role
            </Button>
          )}
        </>
      }
    >
      {renderBody()}
    </ReuseableModal>
  );
};

export default RoleUserDetailModal;
