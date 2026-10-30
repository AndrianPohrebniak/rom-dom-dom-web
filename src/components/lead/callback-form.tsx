"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { closeDialog } from "@/actions/dialog";

type CallbackFormProps = {
  idPrefix?: string;
};

export function CallbackForm({ idPrefix = "callback" }: CallbackFormProps) {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="py-4 text-center">
        <p className="text-xl font-extrabold text-ink">Заявку прийнято</p>
        <p className="mt-2 text-base font-medium text-ink/75">
          Скоро передзвонимо на вказаний номер.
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
          Як до Вас звертатись
        </label>
        <Input
          id={`${idPrefix}-name`}
          name="name"
          required
          placeholder="Ваше імʼя"
          className="h-11 rounded-xl bg-background"
        />
      </div>
      <div>
        <label
          className="mb-1.5 block text-base font-medium"
          htmlFor={`${idPrefix}-phone`}
        >
          Номер телефону
        </label>
        <Input
          id={`${idPrefix}-phone`}
          name="phone"
          required
          type="tel"
          placeholder="+38 050 123 4567"
          className="h-11 rounded-xl bg-background"
          autoComplete="tel"
        />
      </div>
      <Button type="submit" variant="brand" size="xl" className="w-full">
        Передзвоніть мені
      </Button>
      <p className="text-center text-sm font-medium text-ink/70">
        Зазвичай відповідаємо протягом кількох хвилин у робочий час.
      </p>
    </form>
  );
}
