**English** | [Russian](https://github.com/alexeyandkartashov/ucode-ts-example/blob/master/README.ru.md)

# [`ucode.ts`](https://github.com/alexeyandkartashov/ucode.ts) example project

This project demonstrates an [rpcd](https://openwrt.org/docs/techref/rpcd) plugin,
a [procd](https://openwrt.org/docs/techref/procd) service, and a ubus service
that publishes an object with methods. The code is written in TypeScript for the
[ucode](https://ucode.mein.io/) runtime using
[ucode.ts](https://github.com/alexeyandkartashov/ucode.ts).

## Requirements

- [Node.js](https://nodejs.org/) 24.16.x or a compatible newer release.
- npm (included with Node.js).

## Get the example

```sh
git clone https://github.com/alexeyandkartashov/ucode-ts-example.git
cd ucode-ts-example
```

Install dependencies, run checks, and build with npm:

```sh
npm install
npm run check
npm run build
```

Build output is written to `dist/`. The files under `files/` provide the
OpenWrt configuration and rpcd ACL installed alongside the built programs.

For setup details and the full documentation, see the main
[ucode.ts project](https://github.com/alexeyandkartashov/ucode.ts).
