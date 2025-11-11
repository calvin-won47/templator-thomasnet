
import { useConfig } from '../contexts/ConfigContext'

export default function CategorySection() {
  const config = useConfig()
  const categories = (config?.homeCategories?.items as any[]) || [
    {
      name: 'Fasteners',
      image: 'https://picsum.photos/300/200?random=1',
      count: '12,345'
    },
    {
      name: 'Bearings',
      image: 'https://picsum.photos/300/200?random=2',
      count: '8,765'
    },
    {
      name: 'Electrical',
      image: 'https://picsum.photos/300/200?random=3',
      count: '15,432'
    },
    {
      name: 'Plastics',
      image: 'https://picsum.photos/300/200?random=4',
      count: '9,876'
    },
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-center">{config?.sections?.browsePopularCategories?.title || 'Browse Popular Categories'}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <div key={category.name} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <img src={category.image} alt={category.name} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-xl font-semibold mb-2">{category.name}</h3>
                <p className="text-gray-600">{category.count} products</p>
                <a href="#" className="text-primary hover:underline mt-2 inline-block">View all</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
  