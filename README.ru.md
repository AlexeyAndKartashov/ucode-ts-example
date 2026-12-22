[English](https://github.com/alexeyandkartashov/ucode-ts-example/blob/master/README.md) | **Русский**

# Пример [`ucode.ts`](https://github.com/alexeyandkartashov/ucode.ts) проекта

В проекте показаны плагин для
[rpcd](https://openwrt.org/docs/techref/rpcd), служба
[procd](https://openwrt.org/docs/techref/procd) и служба ubus, публикующая объект
с методами. Код написан на TypeScript для рантайма
[ucode](https://ucode.mein.io/) с помощью проекта
[ucode.ts](https://github.com/alexeyandkartashov/ucode.ts).

## Требования

- [Node.js](https://nodejs.org/) 24.16.x или совместимая более новая версия.
- npm (входит в комплект Node.js).

## Получение примера

```sh
git clone https://github.com/alexeyandkartashov/ucode-ts-example.git
cd ucode-ts-example
```

Установите зависимости, запустите проверки и соберите проект с помощью npm:

```sh
npm install
npm run check
npm run build
```

Результат сборки помещается в `dist/`. Файлы в `files/` содержат конфигурацию
OpenWrt и ACL для rpcd, которые устанавливаются вместе с собранными программами.

Подробное описание настройки и проекта см. в основном
[проекте ucode.ts](https://github.com/alexeyandkartashov/ucode.ts).
