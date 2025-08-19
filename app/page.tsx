import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-slate-900 mb-4">
              Custom shadcn/ui Registry
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              A demo registry showcasing custom UI components that can be installed 
              into any project using the shadcn CLI.
            </p>
          </div>

          {/* What is this section */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              What is this registry?
            </h2>
            <p className="text-slate-600 mb-4">
              This is a custom component registry that follows the shadcn/ui registry format. 
              It allows you to share and install custom UI components across different projects 
              using the shadcn CLI, just like the official shadcn/ui registry.
            </p>
            <p className="text-slate-600">
              The registry contains component metadata in JSON format and serves the actual 
              component files via API routes, making them accessible to the shadcn CLI.
            </p>
          </div>

          {/* Available Components */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-6">
              Available Components
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="border border-slate-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Button</h3>
                <p className="text-slate-600 mb-4">
                  A customizable button component with multiple variants and sizes.
                </p>
                <div className="space-y-2">
                  <p className="text-sm text-slate-500">
                    <strong>Registry:</strong> 
                    <Link href="/registry/button.json" className="text-blue-600 hover:underline ml-1">
                      /registry/button.json
                    </Link>
                  </p>
                  <p className="text-sm text-slate-500">
                    <strong>Component:</strong> 
                    <Link href="/components/ui/button.tsx" className="text-blue-600 hover:underline ml-1">
                      /components/ui/button.tsx
                    </Link>
                  </p>
                </div>
              </div>
              
              <div className="border border-slate-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Card</h3>
                <p className="text-slate-600 mb-4">
                  A flexible card component with header, content, and footer sections.
                </p>
                <div className="space-y-2">
                  <p className="text-sm text-slate-500">
                    <strong>Registry:</strong> 
                    <Link href="/registry/card.json" className="text-blue-600 hover:underline ml-1">
                      /registry/card.json
                    </Link>
                  </p>
                  <p className="text-sm text-slate-500">
                    <strong>Component:</strong> 
                    <Link href="/components/ui/card.tsx" className="text-blue-600 hover:underline ml-1">
                      /components/ui/card.tsx
                    </Link>
                  </p>
                </div>
              </div>
              <div className="border border-slate-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Utils</h3>
                <p className="text-slate-600 mb-4">
                  Shared utility helpers used by multiple components (cn function).
                </p>
                <div className="space-y-2">
                  <p className="text-sm text-slate-500">
                    <strong>Registry:</strong> 
                    <Link href="/registry/utils.json" className="text-blue-600 hover:underline ml-1">
                      /registry/utils.json
                    </Link>
                  </p>
                  <p className="text-sm text-slate-500">
                    <strong>File:</strong> 
                    <Link href="/components/ui/utils.ts" className="text-blue-600 hover:underline ml-1">
                      /components/ui/utils.ts
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Usage Instructions */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-6">
              How to Use
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-3">
                  Install Components
                </h3>
                <p className="text-slate-600 mb-4">
                  Once deployed to Vercel, you can install these components into any project using the shadcn CLI:
                </p>
                <div className="bg-slate-900 rounded-lg p-4">
                  <code className="text-green-400">
                    npx shadcn@latest add https://your-app.vercel.app/registry/button.json
                  </code>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-3">
                  Deploy to Vercel
                </h3>
                <p className="text-slate-600 mb-4">
                  This project is ready to deploy to Vercel. Simply connect your repository and deploy:
                </p>
                <div className="bg-slate-900 rounded-lg p-4">
                  <code className="text-green-400">
                    vercel --prod
                  </code>
                </div>
              </div>
            </div>
          </div>

          {/* Registry Structure */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-6">
              Registry Structure
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Registry JSON Format</h3>
                <pre className="bg-slate-100 rounded-lg p-4 text-sm overflow-x-auto">
{`{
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
  "description": "A customizable button component...",
  "keywords": ["button", "ui", "component"]
}`}
                </pre>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Endpoints</h3>
                <ul className="space-y-2 text-slate-600">
                  <li><code className="bg-slate-100 px-2 py-1 rounded">/registry/button.json</code> - Button registry metadata</li>
                  <li><code className="bg-slate-100 px-2 py-1 rounded">/registry/card.json</code> - Card registry metadata</li>
                  <li><code className="bg-slate-100 px-2 py-1 rounded">/components/ui/button.tsx</code> - Button component source</li>
                  <li><code className="bg-slate-100 px-2 py-1 rounded">/components/ui/card.tsx</code> - Card component source</li>
                  <li><code className="bg-slate-100 px-2 py-1 rounded">/registry/utils.json</code> - Utils registry metadata</li>
                  <li><code className="bg-slate-100 px-2 py-1 rounded">/components/ui/utils.ts</code> - Utils source</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
