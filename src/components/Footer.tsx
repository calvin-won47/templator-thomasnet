
import { useConfig } from '../contexts/ConfigContext'

export default function Footer() {
  const config = useConfig()
  const siteName = config?.siteIdentity?.name || 'Thomas Publishing Company'
  return (
    <footer className="bg-secondary text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4">About Thomas</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-accent">About Us</a></li>
              <li><a href="#" className="hover:text-accent">Careers</a></li>
              <li><a href="#" className="hover:text-accent">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">For Buyers</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-accent">Find Suppliers</a></li>
              <li><a href="#" className="hover:text-accent">Product Sourcing</a></li>
              <li><a href="#" className="hover:text-accent">CAD Models</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">For Suppliers</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-accent">Supplier Discovery</a></li>
              <li><a href="#" className="hover:text-accent">Marketing Solutions</a></li>
              <li><a href="#" className="hover:text-accent">Supplier Membership</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-accent">Blog</a></li>
              <li><a href="#" className="hover:text-accent">Industry News</a></li>
              <li><a href="#" className="hover:text-accent">White Papers</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p>© {new Date().getFullYear()} {siteName}. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  )
}
  