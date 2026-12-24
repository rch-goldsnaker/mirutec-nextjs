This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Portafolio de demostraciones

La sección `#demos` reúne las siete aplicaciones de negocio, la colección de siete landing pages y los tres demos 3D anteriores. Las landings cubren belleza, florería, interiores, gimnasio, alojamiento temporal, electricista y gasfitería. Incluye filtros por tipo de proyecto, capturas de las interfaces y enlaces a las webs públicas y a los paneles demo. Está disponible en `/es#demos` y `/en#demos`.

Los dominios y rutas se mantienen en `lib/demo-projects.ts`, los textos en `dictionaries/es.json` y `dictionaries/en.json`, y las capturas en `public/demos/`. La guía completa de enlaces y mantenimiento está en [docs/portfolio-demos.md](./docs/portfolio-demos.md).

El proyecto utiliza `pnpm-lock.yaml`. Para instalar y verificar esta actualización:

```bash
pnpm install --frozen-lockfile
pnpm lint
pnpm exec tsc --noEmit
pnpm build
pnpm start
```

No se requieren nuevas dependencias ni variables de entorno para mostrar el portafolio. Los demos se ejecutan en sus respectivos dominios; esta web solo los presenta y enlaza.
