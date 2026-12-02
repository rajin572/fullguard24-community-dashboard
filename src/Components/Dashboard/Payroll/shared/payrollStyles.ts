/**
 * Design tokens for the Payroll & HR module, measured from the design files.
 * Every Payroll view, table and modal builds on these so they stay in step.
 */

/* ---------------------------------------------------------------- Cards */
export const PAYROLL_CARD_CLASS = "rounded-[12px] border border-[#24344d] bg-[#111a2d]";

/* ---------------------------------------------------------------- Buttons */
export const PAYROLL_PRIMARY_BUTTON_CLASS =
  "inline-flex items-center justify-center gap-1.5 rounded-[8px] bg-[#00a878] font-semibold text-white transition-colors hover:bg-[#009a6e] cursor-pointer disabled:opacity-60";

export const PAYROLL_SECONDARY_BUTTON_CLASS =
  "inline-flex items-center justify-center gap-1.5 rounded-[8px] border border-[#2e405c] bg-[#1a2b40] font-medium text-[#eaedf2] transition-colors hover:bg-[#22364f] cursor-pointer";

export const PAYROLL_GREEN_OUTLINE_BUTTON_CLASS =
  "inline-flex items-center justify-center gap-1.5 rounded-[8px] border border-[#07634f] bg-[#073a32] font-semibold text-[#00dda5] transition-colors hover:bg-[#0a4a3f] cursor-pointer";

export const PAYROLL_CYAN_OUTLINE_BUTTON_CLASS =
  "inline-flex items-center justify-center gap-1.5 rounded-[6px] border border-[#0c3e54] bg-[#073746] font-medium text-[#02add1] transition-colors hover:bg-[#0a4457] cursor-pointer";

export const PAYROLL_DANGER_OUTLINE_BUTTON_CLASS =
  "inline-flex items-center justify-center gap-1.5 rounded-[8px] border border-[#7a1f3d] bg-[#3a0f1f] font-semibold text-[#ff5c7a] transition-colors hover:bg-[#4a1428] cursor-pointer";

/* ---------------------------------------------------------------- Tables */
export const PAYROLL_TH_CLASS =
  "h-auto px-[13px] py-0 text-[8px] font-medium uppercase leading-[10px] tracking-normal text-[#7d97b8] whitespace-normal";

export const PAYROLL_TD_CLASS =
  "px-[13px] py-0 text-[8px] sm:text-[8px] leading-[11px] text-[#bec3ca] max-w-none whitespace-nowrap!";

/* ---------------------------------------------------------------- Text colours */
export const PAYROLL_TEXT = {
  white: "text-white",
  muted: "text-[#829bbb]",
  dim: "text-[#637b99]",
  green: "text-[#00dda5]",
  cyan: "text-[#01b5de]",
  rose: "text-[#ff5c7a]",
  amber: "text-[#ffb020]",
  purple: "text-[#b07bff]",
} as const;

/* ---------------------------------------------------------------- Avatars */
export const PAYROLL_AVATAR_PALETTE = [
  "bg-[#075044] text-[#18e1ae]",
  "bg-[#302b68] text-[#b0a9ff]",
  "bg-[#173e6d] text-[#55b4ff]",
  "bg-[#5b4818] text-[#ffd05a]",
  "bg-[#5d2450] text-[#ff8fd5]",
] as const;

/* ---------------------------------------------------------------- Forms */
/** Wraps a modal form: 6px between label and control, small error text. */
export const PAYROLL_FORM_CLASS =
  "[&_[data-slot=field]]:gap-[6px] [&_[data-slot=field-error]]:text-[10px] [&_[data-slot=field-error]]:leading-3";

/** 38px modal input: dark fill, slate border, small text. */
export const PAYROLL_FIELD_CLASS =
  "h-[38px]! w-full py-0! px-[11px]! rounded-[8px]! border! border-[#3a4d69]! bg-[#050a1c]! text-[9px]! font-normal text-[#efeff1]! placeholder:text-[#5a667b]! shadow-none! focus-visible:border-[#00a878]! focus-visible:ring-0! aria-invalid:border-destructive!";

export const PAYROLL_SELECT_CLASS = `${PAYROLL_FIELD_CLASS} px-[15px]! [&_svg]:opacity-100! [&_svg]:text-white! [&_svg]:size-4! [&_svg]:stroke-[2.5]`;

export const PAYROLL_TEXTAREA_CLASS =
  "min-h-[76px]! py-[11px]! px-[11px]! rounded-[8px]! border-[#3a4d69]! bg-[#050a1c]! text-[9px]! font-normal text-[#efeff1]! placeholder:text-[#5a667b]! shadow-none! focus-visible:border-[#00a878]! focus-visible:ring-0! aria-invalid:border-destructive!";

/** Date picker trigger styled like the inputs, without the calendar icon. */
export const PAYROLL_DATE_CLASS = `${PAYROLL_FIELD_CLASS} justify-start`;

/** Modal footer buttons: Cancel, Save & Add Another, Next / Save. */
export const PAYROLL_MODAL_CANCEL_CLASS =
  "inline-flex h-[33px] cursor-pointer items-center justify-center rounded-[8px] bg-[#1c2a3e] px-[15px] text-[12px] font-semibold text-white transition-colors hover:bg-[#24354d] disabled:opacity-60";

export const PAYROLL_MODAL_SECONDARY_CLASS =
  "inline-flex h-[33px] cursor-pointer items-center justify-center gap-1.5 rounded-[8px] border border-[#08705b] bg-[#15283a] px-[15px] text-[12px] font-semibold text-[#00dca6] transition-colors hover:bg-[#183247] disabled:opacity-60";

export const PAYROLL_MODAL_PRIMARY_CLASS =
  "inline-flex h-[33px] cursor-pointer items-center justify-center gap-1.5 rounded-[8px] bg-[#00a878] px-[15px] text-[12px] font-semibold text-white transition-colors hover:bg-[#009a6e] disabled:opacity-60";

/** Dark row-action button: "Edit Hours", "Export CSV", "View". */
export const PAYROLL_DARK_BUTTON_CLASS =
  "inline-flex h-[28px] cursor-pointer items-center justify-center gap-[9px] whitespace-nowrap rounded-[7px] border border-[#223047] bg-[#1a263a] px-[12px] text-[9.5px] font-medium text-[#e9edf5] transition-colors hover:bg-[#22314a] disabled:opacity-60";

/**
 * Tone of the 40px fields in the smaller Payroll dialogs (Upload Document,
 * Record Leave, Enter Hours): darker fill, softer border, 10px text.
 * Merge it over PAYROLL_FIELD_CLASS / PAYROLL_SELECT_CLASS / PAYROLL_DATE_CLASS.
 */
export const PAYROLL_FIELD_TONE_LG =
  "h-[40px]! border-[#2a3750]! bg-[#04091d]! text-[10px]! placeholder:text-[#6f7c92]!";

/** Placeholder colour of an empty date picker (it renders the placeholder in a <span>). */
export const PAYROLL_DATE_PLACEHOLDER_CLASS = "[&>span]:text-[#6f7c92]!";

/** Bordered box holding one checkbox row, with the blue checked state from the designs. */
export const PAYROLL_CHECKBOX_BOX_CLASS =
  "flex items-center rounded-[8px] border px-[12px] [&_[data-slot=checkbox]]:rounded-[3px] [&_[data-slot=checkbox][data-state=checked]]:border-[#148cff] [&_[data-slot=checkbox][data-state=checked]]:bg-[#148cff] [&_[data-slot=field]]:items-center [&_[data-slot=field]]:gap-[8px]";
