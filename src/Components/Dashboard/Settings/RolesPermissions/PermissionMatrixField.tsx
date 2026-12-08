import { Checkbox } from "@/Components/ui/checkbox";
import { cn } from "@/lib/utils";
import {
  IPermissionPage,
  PERMISSION_ACTION_LABELS,
  PERMISSION_MODULES,
  PermissionAction,
  permissionOf,
} from "@/utils/permissions";

const ACTIONS: PermissionAction[] = ["view", "manage"];

const CHECKBOX_CLASS =
  "size-4 cursor-pointer border-white/30 bg-[#060b17] data-[state=checked]:border-[#5b3df5] data-[state=checked]:bg-[#5b3df5] data-[state=checked]:text-white data-[state=indeterminate]:border-[#5b3df5] data-[state=indeterminate]:bg-[#5b3df5]/40";

/** Adds or removes one page action; "manage" needs "view", so the two move together. */
const applyToggle = (
  granted: Set<string>,
  page: IPermissionPage,
  action: PermissionAction,
  checked: boolean
) => {
  const view = permissionOf(page.key, "view");
  const manage = permissionOf(page.key, "manage");
  if (checked) {
    granted.add(view);
    if (action === "manage") granted.add(manage);
  } else {
    granted.delete(manage);
    if (action === "view") granted.delete(view);
  }
};

interface PermissionMatrixFieldProps {
  value: string[];
  onChange?: (next: string[]) => void;
  readOnly?: boolean;
  invalid?: boolean;
}

/**
 * Page-by-page View / Manage grid over the dashboard permission catalog.
 * Permissions outside the catalog in `value` are kept as they are.
 */
const PermissionMatrixField: React.FC<PermissionMatrixFieldProps> = ({
  value,
  onChange,
  readOnly = false,
  invalid = false,
}) => {
  const granted = new Set(value);
  const has = (page: IPermissionPage, action: PermissionAction) =>
    granted.has(permissionOf(page.key, action)) &&
    (action === "view" || granted.has(permissionOf(page.key, "view")));

  const update = (pages: IPermissionPage[], action: PermissionAction, checked: boolean) => {
    const next = new Set(value);
    pages.forEach((page) => applyToggle(next, page, action, checked));
    onChange?.([...next]);
  };

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border bg-[#080d19]",
        invalid ? "border-rose-500/60" : "border-white/10"
      )}
    >
      <div className="grid grid-cols-[1fr_64px_72px] items-center border-b border-white/10 bg-[#0b1324] px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
        <span>Page</span>
        {ACTIONS.map((action) => (
          <span key={action} className="text-center">
            {PERMISSION_ACTION_LABELS[action]}
          </span>
        ))}
      </div>

      {PERMISSION_MODULES.map((module) => (
        <div key={module.key} className="border-b border-white/5 last:border-b-0">
          <div className="grid grid-cols-[1fr_64px_72px] items-center bg-white/[0.03] px-3 py-2">
            <span className="text-xs font-semibold text-white">{module.label}</span>
            {ACTIONS.map((action) => {
              const count = module.pages.filter((page) => has(page, action)).length;
              const state =
                count === module.pages.length ? true : count > 0 ? "indeterminate" : false;
              return (
                <span key={action} className="flex justify-center">
                  <Checkbox
                    aria-label={`${PERMISSION_ACTION_LABELS[action]} all ${module.label}`}
                    checked={state}
                    disabled={readOnly}
                    onCheckedChange={(checked) => update(module.pages, action, checked === true)}
                    className={CHECKBOX_CLASS}
                  />
                </span>
              );
            })}
          </div>

          {module.pages.length > 1 &&
            module.pages.map((page) => (
              <div
                key={page.key}
                className="grid grid-cols-[1fr_64px_72px] items-center px-3 py-1.5 hover:bg-white/[0.02]"
              >
                <span className="pl-3 text-[11px] text-slate-300">{page.label}</span>
                {ACTIONS.map((action) => (
                  <span key={action} className="flex justify-center">
                    <Checkbox
                      aria-label={`${PERMISSION_ACTION_LABELS[action]} ${page.label}`}
                      checked={has(page, action)}
                      disabled={readOnly}
                      onCheckedChange={(checked) => update([page], action, checked === true)}
                      className={CHECKBOX_CLASS}
                    />
                  </span>
                ))}
              </div>
            ))}
        </div>
      ))}
    </div>
  );
};

export default PermissionMatrixField;
