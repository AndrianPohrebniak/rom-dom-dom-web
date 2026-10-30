"use client";

import {
  Dialog as DialogRoot,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useDialog } from "@/hooks/useDialog";
import { closeDialog } from "@/actions/dialog";

type AppDialogProps = {
  name: string;
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
};

/** Діалог за імʼям — відкривається через `openDialog(name)` */
export function AppDialog({
  name,
  title,
  description,
  children,
  className,
}: AppDialogProps) {
  const { isOpen } = useDialog(name);

  return (
    <DialogRoot
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) closeDialog();
      }}
    >
      <DialogContent className={className} showCloseButton>
        {(title || description) && (
          <DialogHeader>
            {title ? <DialogTitle>{title}</DialogTitle> : null}
            {description ? (
              <DialogDescription>{description}</DialogDescription>
            ) : null}
          </DialogHeader>
        )}
        {isOpen ? children : null}
      </DialogContent>
    </DialogRoot>
  );
}

export { DialogContent, DialogHeader, DialogTitle, DialogDescription };
