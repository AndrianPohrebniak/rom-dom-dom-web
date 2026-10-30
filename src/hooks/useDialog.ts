"use client";

import { useSyncExternalStore } from "react";
import { getDialog, subscribeDialog } from "@/lib/dialog/store";
import { openDialog, closeDialog } from "@/actions/dialog";

export function useDialog(name?: string) {
  const active = useSyncExternalStore(
    subscribeDialog,
    getDialog,
    () => null
  );

  return {
    active,
    isOpen: name ? active === name : Boolean(active),
    openDialog,
    closeDialog,
  };
}
