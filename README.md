# Jeric Septimo - Portfolio

Personal portfolio of **Jeric Septimo**, an aspiring Web Developer, Software Developer,
Cybersecurity Professional, and Penetration Tester.

Built from scratch with a modern TypeScript stack - no PHP, no jQuery.

## Tech stack

- [Next.js](https://nextjs.org/) (App Router) with React Server Components
- [TypeScript](https://www.typescriptlang.org/) in strict mode
- [Vitest](https://vitest.dev/) for unit tests
- [ESLint](https://eslint.org/) + [Prettier](https://prettier.io/) for code quality
- GitHub Actions for CI/CD

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Scripts

| Script                 | Description                       |
| ---------------------- | --------------------------------- |
| `npm run dev`          | Start the development server      |
| `npm run build`        | Create a production build         |
| `npm run start`        | Run the production build          |
| `npm run lint`         | Run ESLint                        |
| `npm run lint:fix`     | Run ESLint and auto-fix           |
| `npm run format`       | Format the codebase with Prettier |
| `npm run format:check` | Check formatting                  |
| `npm run typecheck`    | Run the TypeScript compiler       |
| `npm run test`         | Run the unit tests                |
| `npm run test:watch`   | Run tests in watch mode           |

## Contact form

The contact form posts to `/api/contact`. It validates input on the server and
supports two delivery modes:

1. **Resend** - set `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and optionally
   `CONTACT_FROM_EMAIL`.
2. **Mailto fallback** - when Resend is not configured, the client opens the
   visitor's email client with a prefilled message.

Copy `.env.example` to `.env.local` and fill in the values you need.

## Project structure

```
src/
  app/                 Next.js App Router routes, metadata, robots, sitemap
  components/          UI sections and interactive components
  data/                Site and project content
  lib/                 Validation and shared helpers
public/
  css/                 Theme and vendor styles
  images/              Photos, dividers, icons and project covers
```

## CI/CD

- `.github/workflows/ci.yml` runs formatting, linting, typechecking, tests and the
  production build on every pull request and push to `main`.
- `.github/workflows/deploy.yml` deploys to Vercel on push to `main` when the
  `VERCEL_TOKEN`, `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID` secrets are configured.
- Dependabot keeps dependencies up to date.
- `main` is protected: changes must land through a pull request with a passing CI
  check.

## License

MIT - see [LICENSE](./LICENSE).
