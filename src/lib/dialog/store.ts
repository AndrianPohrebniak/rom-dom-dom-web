type DialogListener = (dialog: string | null) => void;

let currentDialog: string | null = null;
const listeners = new Set<DialogListener>();

function notify() {
  listeners.forEach((listener) => listener(currentDialog));
}

export function getDialog() {
  return currentDialog;
}

export function setDialog(dialog: string | null) {
  currentDialog = dialog;
  notify();
}

export function subscribeDialog(listener: DialogListener) {
  listeners.add(listener);
  listener(currentDialog);
  return () => {
    listeners.delete(listener);
  };
}
