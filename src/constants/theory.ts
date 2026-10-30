export const theoryIncludes = [
  "Навчання в додатку (Web, iOS, Android)",
  "Онлайн або офлайн на Сихівській, 20",
  "30 лекцій до 40 хв кожна",
  "Проміжні тести після кожної теми",
  "Підсумковий тест — аналог іспиту ТСЦ",
  "Підтримка експерта з ПДР 24/7",
] as const;

/** Ілюстрації з LP — видно від ~420px, осторонь від «Теорія» */
export const theoryBgDecor = [
  {
    src: "/theory/innovation.svg",
    className:
      "left-[-10%] top-[42%] w-28 opacity-30 min-[420px]:w-36 min-[420px]:opacity-35 sm:left-[-4%] sm:w-48 lg:left-auto lg:right-[48%] lg:top-[58%] lg:w-56",
    y: -22,
    rotate: 10,
    duration: 2.4,
  },
  {
    src: "/theory/flexibility.svg",
    className:
      "right-[-8%] top-[8%] w-24 opacity-30 min-[420px]:right-[-4%] min-[420px]:w-32 min-[420px]:opacity-40 sm:w-48 lg:w-56",
    y: 18,
    rotate: -12,
    duration: 2.1,
  },
  {
    src: "/theory/value.svg",
    className:
      "left-[-8%] bottom-[6%] w-28 opacity-30 min-[420px]:w-36 min-[420px]:opacity-40 sm:w-52 lg:left-[2%] lg:w-60",
    y: -18,
    rotate: 8,
    duration: 2.6,
  },
  {
    src: "/theory/innovation.svg",
    className:
      "right-[2%] bottom-[18%] w-24 opacity-25 min-[420px]:block sm:w-32 lg:w-36 lg:opacity-30",
    y: 16,
    rotate: -9,
    duration: 2.2,
  },
] as const;
