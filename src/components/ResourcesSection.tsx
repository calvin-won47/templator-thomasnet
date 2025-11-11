
import { useConfig } from '../contexts/ConfigContext'

export default function ResourcesSection() {
  const config = useConfig()
  const resources = (config?.resources?.items as any[]) || [
    {
      title: 'Industry Trends Report',
      description: 'Latest insights on manufacturing trends',
      image: 'https://picsum.photos/300/200?random=8'
    },
    {
      title: 'Supplier Selection Guide',
      description: 'How to choose the right industrial supplier',
      image: 'https://picsum.photos/300/200?random=9'
    },
    {
      title: 'CAD Model Library',
      description: 'Thousands of free CAD models for engineers',
      image: 'https://picsum.photos/300/200?random=10'
    },
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-center">{config?.sections?.resources?.title || 'Resources'}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {resources.map((resource) => (
            <div key={resource.title} className="bg-white rounded-lg shadow-md overflow-hidden">
              <img src={resource.image} alt={resource.title} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-xl font-semibold mb-2">{resource.title}</h3>
                <p className="text-gray-600 mb-4">{resource.description}</p>
                <a href="#" className="text-primary hover:underline">Read more</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
  