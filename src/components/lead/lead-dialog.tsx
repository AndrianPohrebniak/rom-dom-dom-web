"use client";

import { AppDialog } from "@/components/dialog";
import { LeadFormFields } from "@/components/lead/lead-form-fields";
import { LEAD_DIALOG } from "@/constants/dialogs";

export function LeadDialog() {
  return (
    <AppDialog
      name={LEAD_DIALOG}
      title="Залишай заявку"
      description="Ми з тобою звʼяжемось найближчим часом."
      className="sm:max-w-md"
    >
      <LeadFormFields idPrefix="dialog-lead" />
    </AppDialog>
  );
}
