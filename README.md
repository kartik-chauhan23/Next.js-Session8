# Next.js SSR vs SSG Professional Assignment

A complete Next.js Pages Router project implementing all five requested tasks.

## Requirements
- Node.js 18+
- npm

## Run locally
```bash
npm install
npm run dev
```
Then open `http://localhost:3000`.

## Build for production
```bash
npm run build
npm start
```

## Assignment mapping
1. **trending-movies.js** — `getStaticProps`, local mock API, ISR (`revalidate: 3600`), poster images.
2. **my-orders.js** — `getServerSideProps`, fresh simulated food-order data on each request.
3. **pages/products/[id].js** — five hardcoded IDs, `getStaticPaths`, `getStaticProps`, `fallback: false`.
4. **latest-albums.js** — real GraphQL execution using the `graphql` package against a local mock schema, queried inside `getStaticProps`.
5. **SSR vs SSG diagram** — `public/diagrams/ssr-vs-ssg.png`, plus explanation in `SSR-vs-SSG.md`.

## Routes
- `/`
- `/trending-movies`
- `/my-orders`
- `/products/FK101` through `/products/FK105`
- `/latest-albums`
- `/diagrams/ssr-vs-ssg.png`

## Professional touches
- Responsive UI
- Reusable layout component
- Clear separation of data and utilities
- ISR example alongside pure SSG
- Dynamic static routes
- GraphQL query with typed schema
- Accessible image alt text
- Production build script
