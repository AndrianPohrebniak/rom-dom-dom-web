export const LEAD_DIALOG = "lead";
export const CALLBACK_DIALOG = "callback";

export const DIALOGS = {
  LEAD: LEAD_DIALOG,
  CALLBACK: CALLBACK_DIALOG,
} as const;

export type DialogName = (typeof DIALOGS)[keyof typeof DIALOGS];
