
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useConfig } from '../contexts/ConfigContext'
import { Search, Menu, ChevronDown } from 'lucide-react'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const config = useConfig()

  const categories = [
    'Products',
    'Suppliers',
    'CAD Models',
    'Product News',
    'White Papers',
    'Standards',
    'Webinars',
  ]

  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center space-x-8">
            <Link to="/" className="text-2xl font-bold text-primary">
              {config?.siteIdentity?.name || 'ThomasNet'}
            </Link>
            <div className="hidden md:flex space-x-6">
              {categories.map((category) => (
                <div key={category} className="group relative">
                  <button className="flex items-center text-gray-700 hover:text-primary">
                    {category}
                    <ChevronDown className="ml-1 h-4 w-4" />
                  </button>
                  <div className="absolute hidden group-hover:block bg-white shadow-lg rounded-md p-4 w-48 z-10">
                    <a href="#" className="block py-2 hover:text-primary">Subcategory 1</a>
                    <a href="#" className="block py-2 hover:text-primary">Subcategory 2</a>
                  </div>
                </div>
              ))}
              <Link to="/blog" className="text-gray-700 hover:text-primary">Blog</Link>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative hidden md:block">
              <input
                type="text"
                placeholder="Search products, suppliers..."
                className="border rounded-full py-2 px-4 pl-10 w-64 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Search className="absolute left-3 top-2.5 text-gray-400" />
            </div>
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
        {isMenuOpen && (
          <div className="md:hidden py-4">
            <div className="flex flex-col space-y-3">
              {categories.map((category) => (
                <a key={category} href="#" className="text-gray-700 hover:text-primary">
                  {category}
                </a>
              ))}
              <Link to="/blog" className="text-gray-700 hover:text-primary">Blog</Link>
            </div>
            <div className="mt-4 relative">
              <input
                type="text"
                placeholder="Search..."
                className="border rounded-full py-2 px-4 pl-10 w-full focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Search className="absolute left-3 top-2.5 text-gray-400" />
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
  