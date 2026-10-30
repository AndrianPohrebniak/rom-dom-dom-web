import { setDialog } from "@/lib/dialog/store";

/** Відкрити діалог за імʼям з `constants/dialogs` */
export function openDialog(dialog: string) {
  setDialog(dialog);
}

/** Закрити активний діалог */
export function closeDialog() {
  setDialog(null);
}
