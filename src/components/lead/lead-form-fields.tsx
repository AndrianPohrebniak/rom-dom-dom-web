"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { closeDialog } from "@/actions/dialog";

type LeadFormFieldsProps = {
  idPrefix?: string;
  onSuccess?: () => void;
};

export function LeadFormFields({
  idPrefix = "lead",
  onSuccess,
}: LeadFormFieldsProps) {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
    onSuccess?.();
  }

  if (sent) {
    return (
      <div className="py-6 text-center">
        <p className="text-xl font-semibold text-ink">Дякуємо!</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Заявка прийнята, менеджер звʼяжеться з вами.
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-6 rounded-full"
          onClick={() => closeDialog()}
        >
          Закрити
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label
          className="mb-1.5 block text-sm font-medium"
          htmlFor={`${idPrefix}-name`}
        >
          Імʼя
        </label>
        <Input
          id={`${idPrefix}-name`}
          name="name"
          required
          placeholder="Твоє імʼя"
          className="h-11 rounded-xl bg-background"
        />
      </div>
      <div>
        <label
          className="mb-1.5 block text-sm font-medium"
          htmlFor={`${idPrefix}-phone`}
        >
          Телефон
        </label>
        <Input
          id={`${idPrefix}-phone`}
          name="phone"
          required
          type="tel"
          placeholder="+38 050 123 4567"
          className="h-11 rounded-xl bg-background"
        />
      </div>
      <div>
        <label
          className="mb-1.5 block text-sm font-medium"
          htmlFor={`${idPrefix}-interest`}
        >
          Що цікавить
        </label>
        <select
          id={`${idPrefix}-interest`}
          name="interest"
          className="h-11 w-full rounded-xl border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          defaultValue="full"
        >
          <option value="theory">Теорія</option>
          <option value="practice">Практика</option>
          <option value="full">Повний шлях</option>
        </select>
      </div>
      <Button
        type="submit"
        className="h-12 w-full rounded-full bg-brand text-base font-semibold text-brand-foreground hover:bg-brand/90"
      >
        Залишити заявку
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        Натискаючи кнопку, ти погоджуєшся на звʼязок щодо навчання.
      </p>
    </form>
  );
}
