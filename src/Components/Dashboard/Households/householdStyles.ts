import type { CSSProperties } from "react";

export const RESIDENT_FORM_CLASS =
  "[&_[data-slot=field]]:gap-1.5 [&_[data-slot=field-error]]:text-[11px]";

export const RESIDENT_FIELD_CLASS =
  "h-9! py-0! px-[11px]! rounded-[6px]! border-[#2b3b54]! bg-[#05091b]! text-[13px]! text-[#bfbfbf]! placeholder:text-[#bfbfbf]! shadow-none! focus-visible:border-[#08a4cb]! aria-invalid:border-destructive!";

export const RESIDENT_SELECT_CLASS = `${RESIDENT_FIELD_CLASS} [&_svg]:opacity-100! [&_svg]:text-[#eff0f1]!`;

/** 1px border drawn as 4px dashes with 4px gaps, which CSS `border-dashed` cannot set. */
export const RESIDENT_DROPZONE_STYLE: CSSProperties = {
  backgroundImage:
    "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='100%25' height='100%25'%3e%3crect width='100%25' height='100%25' fill='none' rx='4' ry='4' stroke='%2371727A' stroke-width='2' stroke-dasharray='4%2c4'/%3e%3c/svg%3e\")",
};

export const RESIDENT_DROPZONE_CLASS =
  "w-full h-[90px] p-0 gap-0 border-0 rounded-[4px] bg-[#05091b] hover:bg-[#070d22] data-[dragging=true]:bg-[#0a1430]";

export const RESIDENT_UPLOAD_ITEM_CLASS = "border-[#2b3b54] bg-[#05091b] text-[#bfbfbf]";

export const RESIDENT_CANCEL_BUTTON_CLASS =
  "h-7 rounded-[6px] border border-[#223148] bg-[#172337] px-[9px] text-xs font-medium text-[#eef2f8] hover:bg-[#1d2b42] hover:text-white";

export const RESIDENT_SUBMIT_BUTTON_CLASS =
  "h-7 rounded-[6px] bg-[#08a4cb] px-[9px] text-xs font-medium text-white hover:bg-[#0793b6]";
