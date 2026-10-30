export const prices = {
  theory: {
    amount: 3000,
    oldAmount: 3500,
    title: "Теоретичний курс",
    period: "курс",
  },
  practice: {
    amount: 3000,
    oldAmount: undefined as number | undefined,
    hours: 40,
    title: "Практичний курс",
    period: "40 год",
  },
  full: {
    amount: 6000,
    oldAmount: 6500,
    title: "Повний шлях",
    period: "теорія + практика",
  },
  extraLesson: {
    amount: 800,
    hours: 2,
    title: "Додатковий урок",
    period: "2 год",
  },
  installmentFirst: 5800,
} as const;
