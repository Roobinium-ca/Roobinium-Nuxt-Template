# Настройка и запуск Roobinium Nuxt Template

## 🚀 Быстрый старт

### 1. Установка зависимостей
```bash
npm install
```

### 2. Запуск сервера разработки
```bash
npm run dev
```

Приложение будет доступно по адресу: **http://localhost:3000**

## 📋 Что было исправлено

### Проблема с отсутствующими Tailwind CSS плагинами
- Установлены `@tailwindcss/forms` и `@tailwindcss/typography`
- Обновлен `@nuxtjs/robots` до версии 4.0.0 для лучшей совместимости

### Установленные зависимости
```json
{
  "@tailwindcss/forms": "^0.5.7",
  "@tailwindcss/typography": "^0.5.10",
  "@nuxtjs/robots": "^4.0.0"
}
```

## 🎯 Доступные команды

```bash
# Разработка
npm run dev          # Запуск сервера разработки
npm run build        # Сборка для продакшена
npm run preview      # Предварительный просмотр
npm run generate     # Генерация статического сайта

# Качество кода
npm run lint         # Проверка кода
npm run lint:fix     # Автоисправление ошибок
npm run typecheck    # Проверка типов TypeScript
```

## 🌐 Доступные страницы

- **Главная страница**: http://localhost:3000/
- **О нас**: http://localhost:3000/about
- **Блог**: http://localhost:3000/blog

## 🔧 Особенности шаблона

### ✅ Реализовано
- [x] Nuxt 4 с Vite
- [x] TypeScript поддержка
- [x] Tailwind CSS с кастомными компонентами
- [x] SEO оптимизация (мета-теги, sitemap, robots.txt)
- [x] Социальные шейринги (Facebook, Twitter, LinkedIn, WhatsApp)
- [x] Responsive дизайн
- [x] Pinia store для управления состоянием
- [x] Компоненты для SEO и социальных шейрингов
- [x] Современная архитектура с composables

### 🎨 Дизайн
- Современный и чистый интерфейс
- Адаптивная верстка для всех устройств
- Кастомные компоненты и утилиты
- Градиенты и анимации

### 📱 Социальные шейринги
Поддерживаемые платформы:
- Facebook
- Twitter/X
- LinkedIn
- WhatsApp
- Копирование ссылки

### 🔍 SEO возможности
- Автоматическая генерация sitemap.xml
- Настройка robots.txt
- Open Graph мета-теги
- Twitter Card мета-теги
- Структурированные данные (JSON-LD)

## 🚀 Следующие шаги

1. **Настройка переменных окружения**
   Создайте файл `.env`:
   ```env
   SITE_URL=http://localhost:3000
   NODE_ENV=development
   ```

2. **Кастомизация**
   - Измените цвета в `tailwind.config.js`
   - Обновите контент в страницах
   - Добавьте свои изображения в `public/`

3. **Деплой**
   - Vercel: `npm run generate` и загрузите `.output/public`
   - Netlify: подключите репозиторий
   - Docker: используйте предоставленный Dockerfile

## 🆘 Поддержка

Если возникли проблемы:
1. Убедитесь, что Node.js версии 18+ установлен
2. Удалите `node_modules` и `package-lock.json`
3. Выполните `npm install` заново
4. Проверьте логи в консоли

## 📝 Структура проекта

```
├── assets/css/main.css          # Основные стили
├── components/                  # Vue компоненты
│   ├── SeoMeta.vue            # SEO компонент
│   └── SocialSharing.vue      # Социальные шейринги
├── composables/                # Composable функции
│   ├── useSeo.ts             # SEO утилиты
│   └── useSocialSharing.ts   # Социальные шейринги
├── layouts/default.vue         # Основной макет
├── pages/                     # Страницы приложения
│   ├── index.vue             # Главная страница
│   ├── about.vue             # О нас
│   └── blog/index.vue        # Блог
├── stores/app.ts              # Pinia store
├── nuxt.config.ts             # Конфигурация Nuxt
├── tailwind.config.js         # Конфигурация Tailwind
└── tsconfig.json              # Конфигурация TypeScript
```

---

🎉 **Готово!** Ваш Nuxt 4 шаблон с Vite, SEO оптимизацией и социальными шейрингами готов к использованию!
