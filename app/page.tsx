import Link from 'next/link'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Next.js Concepts Demo',
  description: 'A comprehensive demo of Next.js features',
}

// Server Component (default in App Router)
async function ServerData() {
  // Simulating server-side data fetching
  const data = await new Promise(resolve => 
    setTimeout(() => resolve({ message: 'Server-side data loaded!' }), 100)
  )
  
  return (
    <div className="bg-blue-50 p-4 rounded-lg mb-4">
      <h3 className="font-semibold text-blue-800">Server Component</h3>
      <p>{(data as any).message}</p>
      <small className="text-blue-600">This renders on the server!</small>
    </div>
  )
}

export default function Home() {
  return (
    <main className="min-h-screen p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-8 text-center">
        Next.js 14 Concepts Demo
      </h1>
      
      <div className="grid md:grid-cols-2 gap-6">
        {/* Server Components */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">1. Server Components</h2>
          <ServerData />
        </section>

        {/* App Router & File-based Routing */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">2. App Router & Routing</h2>
          <div className="space-y-2">
            <Link 
              href="/about" 
              className="block bg-green-100 p-3 rounded hover:bg-green-200 transition-colors"
            >
              📄 About Page (Static Route)
            </Link>
            <Link 
              href="/blog/1" 
              className="block bg-purple-100 p-3 rounded hover:bg-purple-200 transition-colors"
            >
              📝 Blog Post (Dynamic Route)
            </Link>
            <Link 
              href="/api/hello" 
              className="block bg-orange-100 p-3 rounded hover:bg-orange-200 transition-colors"
            >
              🔌 API Route
            </Link>
          </div>
        </section>

        {/* Image Optimization */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">3. Image Optimization</h2>
          <div className="bg-gray-100 p-4 rounded-lg">
            <p className="text-sm mb-2">Next.js automatically optimizes images:</p>
            <div className="bg-gray-300 h-32 rounded flex items-center justify-center">
              <span className="text-gray-600">Image Component Demo</span>
            </div>
            <code className="text-xs block mt-2">{'<Image src="/pic.jpg" alt="..." width={300} height={200} />'}</code>
          </div>
        </section>

        {/* Client Components */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">4. Client Components</h2>
          <Link 
            href="/interactive" 
            className="block bg-red-100 p-3 rounded hover:bg-red-200 transition-colors"
          >
            🎯 Interactive Page
          </Link>
        </section>
      </div>

      {/* Features List */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold mb-4">✨ Features Demonstrated:</h2>
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <div className="bg-gray-50 p-4 rounded">
            <h3 className="font-semibold mb-2">Core Features</h3>
            <ul className="space-y-1">
              <li>• App Router</li>
              <li>• Server Components</li>
              <li>• Client Components</li>
              <li>• File-based Routing</li>
            </ul>
          </div>
          <div className="bg-gray-50 p-4 rounded">
            <h3 className="font-semibold mb-2">Advanced Features</h3>
            <ul className="space-y-1">
              <li>• Dynamic Routes</li>
              <li>• API Routes</li>
              <li>• Metadata API</li>
              <li>• TypeScript</li>
            </ul>
          </div>
          <div className="bg-gray-50 p-4 rounded">
            <h3 className="font-semibold mb-2">Performance</h3>
            <ul className="space-y-1">
              <li>• Image Optimization</li>
              <li>• Static Generation</li>
              <li>• Code Splitting</li>
              <li>• SEO Optimization</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  )
}