# Custom shadcn/ui Registry Demo

A demo Next.js project that serves as a custom shadcn/ui-style registry, allowing you to share and install custom UI components across different projects using the shadcn CLI.

## Features

- ✅ Next.js 15 with App Router
- ✅ Tailwind CSS v4
- ✅ Custom component registry format
- ✅ Routes for component metadata and source files
- ✅ Ready-to-deploy on Vercel
- ✅ Sample Button and Card components

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── registry/
│   │   │   ├── button.json/route.ts
│   │   │   └── card.json/route.ts
│   │   └── components/
│   │       └── ui/
│   │           ├── button.tsx/route.ts
│   │           └── card.tsx/route.ts
│   ├── registry/
│   │   ├── button.json/route.ts
│   │   └── card.json/route.ts
│   ├── components/
│   │   └── ui/
│   │       ├── button.tsx/route.ts
│   │       └── card.tsx/route.ts
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   └── ui/
│       ├── button.tsx
│       └── card.tsx
├── lib/
│   └── utils.ts
├── registry/
│   ├── button.json
│   └── card.json
└── vercel.json
```

## Available Components

### Button Component
- **Registry**: `/registry/button.json`
- **Source**: `/components/ui/button.tsx`
- **Features**: Multiple variants (default, destructive, outline, secondary, ghost, link) and sizes (default, sm, lg, icon)

### Card Component
- **Registry**: `/registry/card.json`
- **Source**: `/components/ui/card.tsx`
- **Features**: Flexible card with header, content, and footer sections

### Utils Entry
- **Registry**: `/registry/utils.json`
- **Source**: `/lib/utils.ts`
- **Purpose**: Shared `cn` helper used by multiple components

## Usage

### Local Development

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open http://localhost:3000 in your browser

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with the default settings
4. Your registry will be available at `https://your-app.vercel.app`

### Install Components in Other Projects

Once deployed, you can install components into any project using the shadcn CLI:

```bash
# Install the button component
npx shadcn@latest add https://your-app.vercel.app/registry/button.json

# Install the card component
npx shadcn@latest add https://your-app.vercel.app/registry/card.json

# Optional: Install shared utils once
npx shadcn@latest add https://your-app.vercel.app/registry/utils.json
```

## Registry Format

Each component in the registry follows this JSON structure:

```json
{
  "name": "button",
  "type": "component",
  "files": [
    {
      "path": "components/ui/button.tsx",
      "content": "/components/ui/button.tsx"
    }
  ],
  "dependencies": [],
  "registryDependencies": [],
  "description": "A customizable button component with multiple variants and sizes",
  "keywords": ["button", "ui", "component", "interactive"]
}
```

## Endpoints

- `GET /registry/button.json` - Button component metadata
- `GET /registry/card.json` - Card component metadata
- `GET /components/ui/button.tsx` - Button component source code
- `GET /components/ui/card.tsx` - Card component source code
- `GET /registry/utils.json` - Utils registry metadata
- `GET /components/ui/utils.ts` - Utils source code

## Adding New Components

1. Create your component in `components/ui/`
2. Add a registry JSON file in `registry/`
3. Create routes in `app/registry/` and `app/components/ui/`
4. Update the homepage to include the new component

## Dependencies

- Next.js 15
- React 19
- Tailwind CSS v4
- class-variance-authority
- clsx
- tailwind-merge

## License

MIT
