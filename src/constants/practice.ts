export const practiceIncludes = [
  "40 годин практики",
  "Вибір інструктора й авто в додатку",
  "Навчальне авто приїздить на вашу адресу",
  "Інструктори по всіх районах Львова",
  "Можливість підготуватись за ~1 місяць",
] as const;

export const fullIncludes = [
  "Теорія + практика",
  "Додаток на весь шлях навчання",
  "Старт одразу після оплати",
  "Розтермінування: перший платіж від 5 800 грн",
] as const;

export const extraLessonIncludes = [
  "Якщо треба ще занять після курсу",
  "800 грн за 2 години",
  "Бронювання в додатку",
  "МКП або АКП — на вибір",
] as const;

/** Міні-іконки машин / дороги по боках секції практики (від 420px) */
export const practiceSideIcons = [
  {
    src: "/icons/cars/car-1.svg",
    side: "left",
    top: "6%",
    size: 28,
    sizeLg: 42,
    duration: 14,
    mobile: true,
  },
  {
    src: "/icons/cars/car-2.svg",
    side: "left",
    top: "28%",
    size: 24,
    sizeLg: 34,
    duration: 18,
    mobile: true,
  },
  {
    src: "/icons/cars/car-7.svg",
    side: "left",
    top: "52%",
    size: 22,
    sizeLg: 30,
    duration: 16,
    mobile: false,
  },
  {
    src: "/icons/cars/car-4.svg",
    side: "left",
    top: "74%",
    size: 26,
    sizeLg: 38,
    duration: 20,
    mobile: true,
  },
  {
    src: "/icons/cars/car-5.svg",
    side: "right",
    top: "10%",
    size: 28,
    sizeLg: 40,
    duration: 15,
    mobile: true,
  },
  {
    src: "/icons/cars/car-3.svg",
    side: "right",
    top: "34%",
    size: 24,
    sizeLg: 36,
    duration: 19,
    mobile: true,
  },
  {
    src: "/icons/cars/car-8.svg",
    side: "right",
    top: "58%",
    size: 22,
    sizeLg: 32,
    duration: 17,
    mobile: false,
  },
  {
    src: "/icons/cars/car-6.svg",
    side: "right",
    top: "78%",
    size: 24,
    sizeLg: 28,
    duration: 13,
    mobile: true,
  },
] as const;
