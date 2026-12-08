# Green Plot

Интернет-магазин садовых принадлежностей для учебной практики Front.

В проекте есть главная, категории, каталог, страница товара, скидки, корзина и оформление заказа. Корзина хранится в localStorage. React, Redux Toolkit, React Router DOM и React Hook Form. Страницы и компоненты лежат в отдельных папках с CSS Modules.

## Как запустить

В первом терминале из корня проекта:

```bash
cd backend
npm ci
npm run dev
```

Во втором терминале из корня проекта:

```bash
npm ci
npm run dev
```

Открой адрес, который покажет Vite. Обычно это http://localhost:5173. Для сборки запусти `npm run build`.

Каталог и картинки берутся с API на http://localhost:3333. Папка backend содержит код из [репозитория преподавателя](https://github.com/Ray3en/telran-backend) на коммите `f1f20953ad150a8e4ec3cefbaa73611db0d729b0`. Сервер подтверждает отправку форм, но не сохраняет заказы и заявки.

[Макет Figma](https://www.figma.com/design/GjdhfxXIfFrglI3XO1fkwf/?node-id=1-122).

