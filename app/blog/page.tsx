import Link from 'next/link'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog - Next.js Demo',
  description: 'Blog posts demonstrating Next.js concepts',
}

// Mock blog posts data (in real app, this could come from CMS/API)
const blogPosts = [
  {
    id: 1,
    title: 'Understanding Server Components',
    excerpt: 'Learn how React Server Components work in Next.js 14',
    date: '2024-01-15',
    readTime: '5 min read'
  },
  {
    id: 2,
    title: 'Dynamic Routing Made Simple',
    excerpt: 'Exploring dynamic routes and catch-all segments',
    date: '2024-01-10',
    readTime: '3 min read'
  },
  {
    id: 3,
    title: 'API Routes Best Practices',
    excerpt: 'Building robust API endpoints in Next.js',
    date: '2024-01-05',
    readTime: '7 min read'
  }
]

export default function BlogIndex() {
  return (
    <div className="min-h-screen p-8 max-w-4xl mx-auto">
      <div className="animate-fadeIn">
        <h1 className="text-4xl font-bold mb-8">Blog Posts</h1>
        <p className="text-gray-600 mb-8">
          Exploring Next.js concepts through practical examples
        </p>
        
        <div className="space-y-6">
          {blogPosts.map((post) => (
            <article 
              key={post.id}
              className="border rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex justify-between items-start mb-3">
                <h2 className="text-xl font-semibold">
                  <Link 
                    href={`/blog/${post.id}`}
                    className="hover:text-blue-600 transition-colors"
                  >
                    {post.title}
                  </Link>
                </h2>
                <span className="text-sm text-gray-500">{post.readTime}</span>
              </div>
              
              <p className="text-gray-700 mb-4">{post.excerpt}</p>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">{post.date}</span>
                <Link 
                  href={`/blog/${post.id}`}
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                >
                  Read more →
                </Link>
              </div>
            </article>
          ))}
        </div>
        
        <div className="mt-8 p-4 bg-yellow-50 rounded-lg">
          <p className="text-sm text-yellow-800">
            💡 <strong>Note:</strong> This demonstrates static content generation. 
            In a real blog, you'd fetch this data from a CMS or API.
          </p>
        </div>
      </div>
    </div>
  )
}