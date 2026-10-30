# Romdomdom Landing — план і структура

Лендінг автошколи **ROMDOMDOM** (категорія B, Львів) зі **структурою як у Green Country**, контентом і ассетами з поточного LP [`lp.romdomdom.in.ua`](https://lp.romdomdom.in.ua/), стек **Next.js + TypeScript + Tailwind + shadcn/ui**.

Референс структури: [greencountry.com.ua](https://greencountry.com.ua/)  
Референс бренду / фото / лого: [lp.romdomdom.in.ua](https://lp.romdomdom.in.ua/), [romdomdom.in.ua](https://www.romdomdom.in.ua)

---

## 1. Про школу (факти для контенту)

| Факт | Значення |
|------|----------|
| Категорія | **тільки B** |
| Теорія | **онлайн** (вебдодаток) **або офлайн** (вул. Сихівська, 20) — ціна `X` грн (плейсхолдер до підтвердження) |
| Практика | **40 годин**; при нормальному темпі — готовність до іспиту **за ~1 місяць** |
| Додатки | App Store + Google Play (+ Web) |
| Соцмережі | TikTok, Instagram, Telegram, Viber |
| Телефон (з поточного LP) | `+38 (067) 67-88-000` |
| Адреса | Україна, 79066, м. Львів, вул. Сихівська, 20 |
| USP | додаток на весь шлях, старт без набору групи, авто приїжджає до учня |

**Ціни з поточного LP (уточнити перед продакшеном):**

- Теорія — **3000 грн** (кандидат на `X`)
- Практика / повний орієнтир — **6000 грн** / старт розтермінування **від 5800 грн**
- Hero-офер: 1 місяць · 6000 грн · 40 годин практики

У плані нижче: теорія = `PRICE_THEORY`, практика = `PRICE_PRACTICE`, повний = `PRICE_FULL`. Підставити після підтвердження.

---

## 2. Мапінг структури Green Country → Romdomdom

| Green Country | Romdomdom | Примітка |
|---------------|-----------|----------|
| Sticky header + CTA | Sticky header + «Залишити заявку» / дзвінок | Ті самі якорі секцій |
| Hero: бренд + 1 офер + CTA + відео | Hero: ROMDOMDOM + кат. B + додаток / авто до тебе | Можна взяти відео/3D з поточного LP |
| Stats strip (10 хабів / 20k учнів) | Stats: 40 год · 1 міс · 98% теорія · кат. B | Короткі цифри під школу |
| Курси / пакети з ціною і знижкою | **Дві секції цін:** Теорія, Практика | Картки + `Price` зі знижкою |
| Як потрапити (01–04) | Як навчаємось (4 етапи з LP) | Лінійний шлях |
| Вчителі | **Інструктори** + Avatar | Фото з LP / сайту |
| — | **Автопарк / машини** | Окремої сильної секції в GC немає — додаємо |
| My Green Country (кабінет) | Додаток ROMDOMDOM (скріни + стори) | USP замість «хабів» |
| Відгуки батьків | Відгуки учнів (опційно v1.1) | Google / цитати |
| FAQ | FAQ під автошколу | Ціна, документи, іспит, райони |
| Форма + контакти | Форма заявки + месенджери | Telegram / Viber |
| Footer | Footer з соцмережами + сторами | Як у GC за роллю |

**Що свідомо не копіюємо з GC:** зелений скрапбук-візуал, мультивалюта, підручники, Age+Level. Беремо **каркас і дисципліну секцій**, не палітру.

---

## 3. Порядок секцій сторінки (зверху вниз)

Один job на секцію. Перший viewport — бренд + 1 headline + 1 підтримуючий рядок + CTA + домінантне зображення/відео.

```
Header (sticky)
└─ Hero
└─ Stats (коротка стрічка цифр)
└─ TheoryPricing          # розпис по цінах теорія
└─ PracticePricing        # розпис по цінах практика
└─ HowItWorks             # 01–04 (з LP)
└─ App                    # App Store / Google Play / Web
└─ Instructors            # інструктори
└─ Fleet                  # машини
└─ FAQ                    # коротко
└─ LeadForm               # заявка
Footer
```

Якорі для хедера:

| Label | `href` |
|-------|--------|
| Теорія | `#theory` |
| Практика | `#practice` |
| Як навчаємось | `#how` |
| Додаток | `#app` |
| Інструктори | `#instructors` |
| Автопарк | `#fleet` |
| Заявка | `#apply` (кнопка CTA) |

---

## 4. Деталізація секцій

### 4.1. Header (як у Green Country)

- Sticky, напівпрозорий фон + `backdrop-blur`
- Зліва: лого ROMDOMDOM (з поточного LP)
- Центр / справа: якір-навігація (таблиця вище)
- Справа: телефон + жовта/акцентна CTA «Залишити заявку»
- Мобайл: бургер з тими ж якорями + CTA
- Соц-іконки можна тримати в футері; у хедері — опційно Telegram/Viber після CTA

**Компонент:** `components/layout/header` → імпортує UI з `components/ui/*`

### 4.2. Hero

**Мета:** продати запис / старт у додатку, не SEO-простыню.

- Eyebrow: `Автошкола · категорія B · Львів`
- H1: щось на кшталт *«Права через додаток. Авто приїде до тебе»* (тон уточнити)
- Підзаголовок: теорія онлайн або на Сихові · практика 40 год · старт без групи
- Primary CTA: «Залишити заявку» → `#apply`
- Secondary CTA: «Спробувати в додатку» / «Дивитись відео»
- Візуал: hero-медіа з `lp.romdomdom.in.ua` (відео директора / 3D авто / фото)
- Міні-бейджі: App Store · Google Play · Web

**Не класти в hero:** таблиці цін, адресу блоком, розклад, SEO-абзаци.

### 4.3. Stats strip

4 цифри в ряд (як «10 / 12 / 20 000 / 5» у GC):

1. Категорія **B**
2. **40** годин практики
3. **~1** місяць до іспиту (при виконанні програми)
4. **98%** теорія з 1-го разу (з LP — перевірити актуальність)

### 4.4. TheoryPricing — `#theory`

**Мета:** один прозорий офер теорії.

- Заголовок: «Теорія»
- Підзаголовок: онлайн у вебдодатку **або** офлайн на Сихівській, 20
- Картки / один пакет:
  - Назва: «Теоретичний курс»
  - Ціна: `Price` з `amount={PRICE_THEORY}` (і опційно `oldAmount` зі знижкою)
  - Що входить: ~30 лекцій до 40 хв, проміжні тести, підсумковий тест як у ТСЦ, підтримка ПДР 24/7, Web/iOS/Android
  - Формати: Online / Offline (два чіпи або таби)
- CTA: «Записатися на теорію»

### 4.5. PracticePricing — `#practice`

**Мета:** практика як окремий продукт (як окремий пакет у GC).

- Заголовок: «Практика»
- Підзаголовок: 40 годин · бронювання авто/інструктора в додатку · авто на вашу адресу
- Картка(и):
  - «Практичний курс · 40 год» → `PRICE_PRACTICE`
  - Опційно «Повний шлях» (теорія + практика) → `PRICE_FULL` з `Price` discount
- Що входить / не входить (пальне, АКП доплата, авто на іспит — **уточнити й зафіксувати**)
- Нотатка: *«Якщо пройти програму в темпі — до іспиту можна підійти за місяць»*
- CTA: «Записатися на практику»

### 4.6. HowItWorks — `#how`

4 кроки з поточного LP (нумерація як у GC `01 → 04`):

1. Обрати формат теорії → оплата → старт одразу  
2. Лекції + тести в додатку → підсумковий тест  
3. Іспит теорії в ТСЦ через кабінет ГСЦ → відкривається практика  
4. Бронювання авто/інструктора → іспит практики → права  

### 4.7. App — `#app`

- Скріни додатку (з LP / сторів)
- Кнопки: App Store · Google Play · Web
- Короткий список: бронювання занять, вибір авто/інструктора, тести ПДР, безкоштовна 1-ша лекція

### 4.8. Instructors — `#instructors`

- Сітка карток: фото (`Avatar`) + ім’я + короткий рядок (район / МКП|АКП)
- Дані: з поточного блоку інструкторів на LP (витягнути імена/фото в `src/data/instructors.ts`)
- CTA вторинний: «Обрати інструктора в додатку»

### 4.9. Fleet — `#fleet`

- Заголовок: «Автопарк»
- Картки машин: фото + марка/модель + МКП/АКП
- Акцент: навчальне авто прибуває на вказану адресу · інструктори по всіх районах Львова
- Ассети: з LP / сайту (або плейсхолдери до зйомки)

### 4.10. FAQ

Мінімум 5 питань:

1. Скільки коштує теорія / практика / повний курс і що входить?  
2. Онлайн і офлайн теорія — у чому різниця?  
3. Чи можна скласти за місяць?  
4. Які документи потрібні (паспорт, ІПН, Ф-083, фото)?  
5. Чи дають авто на іспит у сервісний центр?  

### 4.11. LeadForm — `#apply`

- Короткі поля: ім’я, телефон, що цікавить (теорія / практика / повний), коментар
- Успіх / помилка — явні стани (не лишати «мертвий» Webflow fail у DOM як видимий текст)
- Поруч: телефон, Telegram, Viber

### 4.12. Footer

- Лого + короткий слоган
- Навігація-якорі (дубль хедера)
- Соцмережі: TikTok · Instagram · Telegram · Viber
- Адреса · телефон · посилання на стори
- Copyright

---

## 5. Стек і структура репозиторію

```
rom-dom-dom/
├── docs/
│   └── PLAN.md                 ← цей файл
├── public/
│   ├── brand/                  ← лого з LP
│   ├── instructors/
│   ├── fleet/
│   └── app/                    ← скріни додатку
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx            ← збирає секції
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/                 ← shadcn (бібліотека) — НЕ чіпати руками без потреби
│   │   │   ├── avatar.tsx
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── sheet.tsx       ← мобільне меню
│   │   │   └── ...
│   │   ├── avatar/             ← наш шар: реекспорт / обгортка над ui
│   │   ├── price/              ← Price with discount
│   │   ├── layout/
│   │   │   ├── header/
│   │   │   └── footer/
│   │   └── sections/
│   │       ├── hero/
│   │       ├── stats/
│   │       ├── theory-pricing/
│   │       ├── practice-pricing/
│   │       ├── how-it-works/
│   │       ├── app/
│   │       ├── instructors/
│   │       ├── fleet/
│   │       ├── faq/
│   │       └── lead-form/
│   ├── data/                   ← instructors, fleet, prices, nav, faq
│   ├── lib/
│   │   └── utils.ts            ← cn() з shadcn
│   └── types/
└── components.json             ← shadcn config
```

**Стек:**

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui
- lucide-react (іконки)

---

## 6. Патерн імпортів (бібліотека → реекспорт)

Як домовлялись: **спочатку ставимо / генеруємо компонент у `components/ui` (бібліотека shadcn), далі реекспортуємо або обгортаємо в нашому шарі**, а секції імпортують уже з нашого шару — не напряму з `ui`, окрім дрібних примітивів за домовленістю.

### 6.1. Avatar

```bash
npx shadcn@latest add avatar
# → src/components/ui/avatar.tsx
```

Потім наш шар:

```ts
// src/components/avatar/index.ts
export {
  Avatar,
  AvatarImage,
  AvatarFallback,
} from "@/components/ui/avatar";
```

Опційно обгортка для інструктора:

```tsx
// src/components/avatar/instructor-avatar.tsx
import { Avatar, AvatarFallback, AvatarImage } from "@/components/avatar";

type Props = { src: string; name: string; className?: string };

export function InstructorAvatar({ src, name, className }: Props) {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);

  return (
    <Avatar className={className}>
      <AvatarImage src={src} alt={name} />
      <AvatarFallback>{initials}</AvatarFallback>
    </Avatar>
  );
}
```

Секція інструкторів:

```ts
import { InstructorAvatar } from "@/components/avatar/instructor-avatar";
```

### 6.2. Price (with discount)

Немає готового shadcn «Price» — робимо свій компонент (може всередині використовувати `Badge` з ui).

```tsx
// src/components/price/index.tsx
type PriceProps = {
  amount: number;
  oldAmount?: number;      // якщо є — показуємо закреслену ціну
  currency?: string;       // default "грн"
  period?: string;         // напр. "курс" | "40 год"
  className?: string;
};

export function Price({
  amount,
  oldAmount,
  currency = "грн",
  period,
  className,
}: PriceProps) {
  const hasDiscount =
    typeof oldAmount === "number" && oldAmount > amount;

  return (
    <div className={className}>
      {hasDiscount && (
        <span className="text-muted-foreground line-through">
          {oldAmount} {currency}
        </span>
      )}
      <span className="text-3xl font-semibold tabular-nums">
        {amount} {currency}
      </span>
      {period && (
        <span className="text-muted-foreground"> / {period}</span>
      )}
    </div>
  );
}
```

Використання в картках теорії/практики:

```tsx
import { Price } from "@/components/price";

<Price amount={3000} oldAmount={3500} period="курс" />
```

### 6.3. Header / Footer

```ts
// src/components/layout/header/index.tsx
// імпортує Button, Sheet з @/components/ui/* (або реекспортів)
// nav items з @/data/nav

// src/components/layout/footer/index.tsx
// соцпосилання з @/data/social
```

Barrel для layout (за бажанням):

```ts
// src/components/layout/index.ts
export { Header } from "./header";
export { Footer } from "./footer";
```

### 6.4. Секції

Кожна секція — папка з `index.tsx` (+ локальні дрібні частини за потреби).  
`page.tsx` лише збирає:

```tsx
import { Header, Footer } from "@/components/layout";
import { Hero } from "@/components/sections/hero";
import { TheoryPricing } from "@/components/sections/theory-pricing";
import { PracticePricing } from "@/components/sections/practice-pricing";
import { Instructors } from "@/components/sections/instructors";
import { Fleet } from "@/components/sections/fleet";
// ...

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        {/* ... */}
      </main>
      <Footer />
    </>
  );
}
```

**Правило:** секції не імпортують «сирий» Radix напряму; йдуть через `components/ui` → наш шар (`avatar`, `price`, `layout`).

---

## 7. Дані (`src/data`)

```ts
// prices.ts
export const prices = {
  theory: { amount: 3000, oldAmount?: number },      // X
  practice: { amount: 3000, hours: 40 },
  full: { amount: 6000, oldAmount: 6500 },           // приклад
  installmentFirst: 5800,
} as const;

// nav.ts — пункти хедера
// social.ts — tiktok, instagram, telegram, viber urls
// instructors.ts — { id, name, photo, note }[]
// fleet.ts — { id, name, photo, transmission }[]
// faq.ts — { q, a }[]
// how-it-works.ts — 4 кроки
```

Посилання на стори / додаток — окремими константами в `data/links.ts`.

---

## 8. Дизайн-напрям (коротко)

- База: темна палітра + жовтий/teal акцент з поточного ROMDOMDOM LP (не зелений GC)
- CSS variables у `globals.css` (`--brand`, `--accent`, `--surface`, …)
- Типографіка: виразна (не Inter/Roboto за замовчуванням) — кандидати: Montserrat (як на LP) або пара display + body
- Hero full-bleed; без карток у hero; картки — лише для цін / інструкторів / машин (інтерактивний вибір офера)
- Motion: sticky header transition, легкий fade/slide секцій, hover на CTA (2–3 навмисні рухи)

---

## 9. Ассети

| Що | Звідки |
|----|--------|
| Лого | LP / основний сайт ROMDOMDOM → `public/brand/` |
| Hero media | відео / 3D / фото з LP |
| Інструктори | блок інструкторів з LP |
| Авто | фото з LP / сайту; інакше плейсхолдери |
| Скріни додатку | LP / стори |
| Іконки сторів | lucide / прості SVG |

Структуру секцій і «повітря» — як у Green Country; картинки й бренд — ROMDOMDOM.

---

## 10. Порядок імплементації

1. `create-next-app` + Tailwind + TS  
2. `shadcn init` → `add avatar button card input sheet badge separator`  
3. Реекспорти: `components/avatar`, `components/price`, каркас `layout/header|footer`  
4. `data/*` з плейсхолдер-цінами  
5. Секції по порядку: Header → Hero → Theory → Practice → Instructors → Fleet → Footer  
6. How / App / FAQ / Form  
7. Підключити реальні ассети з LP  
8. Адаптив + перевірка якорів і форми  

---

## 11. Відкриті питання (перед контент-локом)

1. Фінальні цифри: теорія `X`, практика, повний, розтермінування — що саме входить / не входить (пальне, АКП, авто на іспит).  
2. Список інструкторів і машин для v1 (скільки карток).  
3. Точні URL: App Store, Google Play, TikTok, Instagram, Telegram, Viber.  
4. Форма: куди слати (API / Telegram bot / email) — у плані поки UI-only.  
5. Чи робимо відгуки в v1, чи лишаємо на v1.1.

---

## 12. Definition of done (v1)

- [ ] Sticky header з якорями як у GC  
- [ ] Hero без SEO-простыні, 1 офер + CTA  
- [ ] Окремі секції цін теорії та практики з `Price` (+ discount)  
- [ ] Інструктори через `Avatar` (ui → re-export)  
- [ ] Секція машин  
- [ ] Footer з TikTok / Instagram / Telegram / Viber  
- [ ] Імпорти: `ui` (бібліотека) → наші обгортки → секції  
- [ ] Мобайл: бургер, читабельні шрифти, робочі якорі  
