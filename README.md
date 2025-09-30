
# Анкета на react-hook-form

Этот маленький проект построен на [Next.JS](https://nextjs.org), компонентах от [Shadc/ui](https://ui.shadcn.com/) и использованием [react-hook-form](https://react-hook-form.com)

<div align="center" style="display: flex; justify-content: center; gap: 2rem; align-items: center;">
  <a href="https://nextjs.org">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://assets.vercel.com/image/upload/v1662130559/nextjs/Icon_dark_background.png" height="60">
      <img alt="Next.js logo"  src="https://cdn.svglogos.dev/logos/nextjs-icon.svg" height="60">
    </picture>
  </a>
<a href="https://react-hook-form.com" title="React Hook Form - Simple React forms validation">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://react-hook-form.com/images/logo/react-hook-form-logo-only-grey.svg" height="60">
      <img alt="react-hook-form logo"  src="https://react-hook-form.com/images/logo/react-hook-form-logo-only.svg" height="60">
    </picture>
  </a>
<a href="https://ui.shadcn.com/" title="Shadcn/ui - beautiful ui components library">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="static/shadcn-logo_svgstack_com_202509277902.svg" height="60">
      <img alt="Shadcn/ui logo"  src="static/shadcn-logo_svgstack_com_31341758927576.svg" height="60">
    </picture>
  </a>
</div>

## Анкета

Чтобы поиграть для начала:

```bash
npm i
# или
bun i
# затем
bun dev
```

По умолчанию приложение запускается на 3000 порту [http://localhost:3000/quote](http://localhost:3000/quote)

### Структура

>Компонент анкеты находится в `src/widgets/quest`
>Папка src/entities - api для взаимодействия с сервером

---

### Дальнейшие шаги

- [ ] Результат анкетирования можно отправить на сервер из функции `handleSubmit()` используюя реализации хуков по типу [Tanstack Query](https://tanstack.com/query/latest/docs/framework/react/overview)

- [Next.js Документация](https://nextjs.org/docs)
- [React Hook Form ](https://react-hook-form.com/docs/useform)

react-hook-form
: Библиотека длля комфортного взаимодействия с формами
