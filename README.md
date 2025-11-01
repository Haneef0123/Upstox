# Upstox Next.js Application

This is a Next.js project bootstrapped with TypeScript, Tailwind CSS v4, and custom theming support.

## Features

- Next.js 16 with App Router
- TypeScript for type safety
- Tailwind CSS v4 with custom design tokens
- Light and dark mode theming
- CSS variables for consistent design patterns
- ESLint for code quality

## Design System

The application uses a comprehensive design system with CSS variables for theming:

- **Colors**: Background, foreground, primary, secondary, muted, accent, destructive, and more
- **Typography**: Sans, serif, and mono font families
- **Shadows**: Multiple shadow variants (sm, md, lg, xl, 2xl)
- **Radius**: Customizable border radius values
- **Sidebar**: Dedicated sidebar theming support

All design tokens automatically adjust between light and dark modes.

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build the application for production
- `npm start` - Start the production server
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── app/
│   ├── layout.tsx      # Root layout with metadata
│   ├── page.tsx        # Home page with theme demo
│   └── globals.css     # Global styles and design tokens
```

## Theme Customization

The design tokens are defined in `src/app/globals.css`:

- `:root` - Light mode variables
- `.dark` - Dark mode overrides
- `@theme inline` - Tailwind CSS v4 theme configuration

To customize the theme, modify the CSS variables in `globals.css`.

## Learn More

To learn more about the technologies used:

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS v4](https://tailwindcss.com/docs)
- [TypeScript](https://www.typescriptlang.org/docs/)
