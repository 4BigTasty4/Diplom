'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Breadcrumbs() {
  const pathname = usePathname()
  
  if (pathname === '/') return null

  const paths = pathname.split('/').filter(Boolean)
  
  const breadcrumbMap = {
    'products': 'Products',
    'categories': 'Categories',
    'orders': 'Orders',
    'chat': 'Support Chat',
    'users': 'Users',
    'newProducts': 'New Product',
    'editProducts': 'Edit Product',
  }

  const getBreadcrumbName = (path, index, paths) => {
    if (index === 0) return 'Dashboard'
    if (path === 'editProducts' && paths[index + 1]) {
      return `Edit Product`
    }
    return breadcrumbMap[path] || path.charAt(0).toUpperCase() + path.slice(1)
  }

  return (
    <nav className="flex items-center gap-2 text-sm text-gray-600 mb-4" aria-label="Breadcrumb">
      <Link 
        href="/" 
        className="hover:text-gray-900 transition-colors"
      >
        Dashboard
      </Link>
      {paths.map((path, index) => {
        const isLast = index === paths.length - 1
        const href = '/' + paths.slice(0, index + 1).join('/')
        const name = getBreadcrumbName(path, index, paths)
        
        return (
          <span key={path} className="flex items-center gap-2">
            <svg 
              className="w-4 h-4 text-gray-400" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            {isLast ? (
              <span className="text-gray-900 font-medium">{name}</span>
            ) : (
              <Link 
                href={href} 
                className="hover:text-gray-900 transition-colors"
              >
                {name}
              </Link>
            )}
          </span>
        )
      })}
    </nav>
  )
}

