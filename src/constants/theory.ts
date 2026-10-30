export const theoryIncludes = [
  "Навчання в додатку (Web, iOS, Android)",
  "Онлайн або офлайн на Сихівській, 20",
  "30 лекцій до 40 хв кожна",
  "Проміжні тести після кожної теми",
  "Підсумковий тест — аналог іспиту ТСЦ",
  "Підтримка експерта з ПДР 24/7",
] as const;

/** Ілюстрації з LP — осторонь від заголовка «Теорія» */
export const theoryBgDecor = [
  {
    src: "/theory/innovation.svg",
    className: "left-[-8%] top-[38%] w-36 opacity-35 sm:left-[-4%] sm:w-48 lg:left-auto lg:right-[48%] lg:top-[58%] lg:w-56",
    y: -28,
    rotate: 10,
    duration: 2.4,
  },
  {
    src: "/theory/flexibility.svg",
    className: "right-[-4%] top-[4%] w-36 opacity-45 sm:w-48 lg:w-56",
    y: 24,
    rotate: -12,
    duration: 2.1,
  },
  {
    src: "/theory/value.svg",
    className: "left-[-6%] bottom-[4%] w-40 opacity-40 sm:w-52 lg:left-[2%] lg:w-60",
    y: -22,
    rotate: 8,
    duration: 2.6,
  },
  {
    src: "/theory/innovation.svg",
    className: "right-[2%] bottom-[10%] hidden w-36 opacity-30 lg:block",
    y: 20,
    rotate: -9,
    duration: 2.2,
  },
  {
    src: "/theory/flexibility.svg",
    className: "right-[42%] bottom-[6%] hidden w-28 opacity-20 xl:block",
    y: -18,
    rotate: 14,
    duration: 1.9,
  },
  {
    src: "/theory/value.svg",
    className: "right-[28%] top-[2%] hidden w-28 opacity-22 xl:block",
    y: 16,
    rotate: -7,
    duration: 2.3,
  },
] as const;
