import { openDialog } from "@/actions/dialog";
import { CALLBACK_DIALOG, LEAD_DIALOG } from "@/constants/dialogs";

/** Конфіг CTA «Залишити заявку» — як у інших проєктах через openDialog */
export function getLeadActions() {
  return [
    {
      id: "openLeadDialog",
      label: "Залишити заявку",
      onClick: () => openDialog(LEAD_DIALOG),
    },
  ] as const;
}

export function openLeadDialog() {
  openDialog(LEAD_DIALOG);
}

export function openCallbackDialog() {
  openDialog(CALLBACK_DIALOG);
}
