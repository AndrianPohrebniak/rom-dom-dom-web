"use client";

import { AppDialog } from "@/components/dialog";
import { CallbackForm } from "@/components/lead/callback-form";
import { CALLBACK_DIALOG } from "@/constants/dialogs";

export function CallbackDialog() {
  return (
    <AppDialog
      name={CALLBACK_DIALOG}
      title="Зателефонувати мені"
      description="Залиш номер — менеджер передзвонить."
      className="sm:max-w-md"
    >
      <CallbackForm idPrefix="fab-callback" />
    </AppDialog>
  );
}
