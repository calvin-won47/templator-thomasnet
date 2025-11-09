
import { useConfig } from '../contexts/ConfigContext'

export default function HeroSection() {
  const config = useConfig()
  const title = config?.slogan || 'Find the Right Industrial Suppliers'
  const desc = (config?.hero && config.hero.description) || 'Source products from thousands of industrial manufacturers'
  return (
    <section className="bg-primary text-white py-16">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl font-bold mb-6">{title}</h1>
        <p className="text-xl mb-8">{desc}</p>
        <div className="max-w-2xl mx-auto relative">
          <input
            type="text"
            placeholder="Search products, suppliers, CAD models..."
            className="w-full py-4 px-6 rounded-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <button className="absolute right-2 top-2 bg-accent text-white py-2 px-6 rounded-full hover:bg-orange-700">
            Search
          </button>
        </div>
      </div>
    </section>
  )
}
  