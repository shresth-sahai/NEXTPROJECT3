import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About - Next.js Demo',
  description: 'Learn about this Next.js demonstration project',
}

export default function About() {
  return (
    <div className="min-h-screen p-8 max-w-4xl mx-auto">
      <div className="animate-fadeIn">
        <h1 className="text-4xl font-bold mb-8">About This Project</h1>
        
        <div className="prose max-w-none">
          <p className="text-lg mb-6">
            This is a comprehensive Next.js 14 demonstration project showcasing 
            all the important concepts in a clean, educational format.
          </p>
          
          <h2 className="text-2xl font-semibold mb-4">Key Concepts Covered:</h2>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="font-semibold text-blue-800 mb-3">App Router</h3>
              <p className="text-sm">
                Next.js 13+ App Router with file-based routing system, 
                layouts, and nested routes.
              </p>
            </div>
            
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="font-semibold text-green-800 mb-3">Server Components</h3>
              <p className="text-sm">
                React Server Components that render on the server for 
                better performance and SEO.
              </p>
            </div>
            
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="font-semibold text-purple-800 mb-3">Client Components</h3>
              <p className="text-sm">
                Interactive components that run in the browser with 
                state management and event handling.
              </p>
            </div>
            
            <div className="bg-orange-50 p-6 rounded-lg">
              <h3 className="font-semibold text-orange-800 mb-3">API Routes</h3>
              <p className="text-sm">
                Full-stack capabilities with API endpoints built 
                right into the Next.js application.
              </p>
            </div>
          </div>
          
          <h2 className="text-2xl font-semibold mb-4">Project Structure:</h2>
          <div className="bg-gray-100 p-4 rounded-lg font-mono text-sm mb-6">
            <pre>{`app/
├── layout.tsx          # Root layout
├── page.tsx           # Homepage  
├── globals.css        # Global styles
├── about/
│   └── page.tsx       # Static route
├── blog/
│   ├── page.tsx       # Blog index
│   └── [id]/
│       └── page.tsx   # Dynamic route
├── interactive/
│   └── page.tsx       # Client component demo
└── api/
    └── hello/
        └── route.ts   # API endpoint`}</pre>
          </div>
          
          <p className="text-gray-600">
            This project demonstrates modern Next.js development patterns 
            while keeping the code concise and educational.
          </p>
        </div>
      </div>
    </div>
  )
}