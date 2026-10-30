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
        <p className="mt-2 text-base font-medium text-ink/75">
          Заявка прийнята, менеджер звʼяжеться з вами.
        </p>
        <Button
          type="button"
          variant="outline"
          size="lg"
          className="mt-6"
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
          className="mb-1.5 block text-base font-medium"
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
          className="mb-1.5 block text-base font-medium"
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
          className="mb-1.5 block text-base font-medium"
          htmlFor={`${idPrefix}-interest`}
        >
          Що цікавить
        </label>
        <select
          id={`${idPrefix}-interest`}
          name="interest"
          className="h-11 w-full rounded-xl border border-input bg-background px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          defaultValue="full"
        >
          <option value="theory">Теорія</option>
          <option value="practice">Практика</option>
          <option value="full">Повний шлях</option>
        </select>
      </div>
      <Button type="submit" variant="brand" size="xl" className="w-full">
        Залишити заявку
      </Button>
      <p className="text-center text-sm font-medium text-ink/70">
        Натискаючи кнопку, ти погоджуєшся на звʼязок щодо навчання.
      </p>
    </form>
  );
}
