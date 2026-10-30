export const LEAD_DIALOG = "lead";

export const DIALOGS = {
  LEAD: LEAD_DIALOG,
} as const;

export type DialogName = (typeof DIALOGS)[keyof typeof DIALOGS];
