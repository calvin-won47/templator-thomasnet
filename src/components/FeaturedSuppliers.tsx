
import { useConfig } from '../contexts/ConfigContext'

export default function FeaturedSuppliers() {
  const config = useConfig()
  const suppliers = (config?.featuredSuppliers?.items as any[]) || [
    {
      name: 'ABC Manufacturing',
      location: 'Chicago, IL',
      description: 'Specializing in precision machining and fabrication',
      logo: 'https://picsum.photos/100/100?random=5'
    },
    {
      name: 'XYZ Industrial',
      location: 'Houston, TX',
      description: 'Leading supplier of industrial components',
      logo: 'https://picsum.photos/100/100?random=6'
    },
    {
      name: 'Global Parts Co.',
      location: 'New York, NY',
      description: 'Worldwide distributor of mechanical parts',
      logo: 'https://picsum.photos/100/100?random=7'
    },
  ]

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-center">{config?.sections?.featuredSuppliers?.title || 'Featured Suppliers'}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {suppliers.map((supplier) => (
            <div key={supplier.name} className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <img src={supplier.logo} alt={supplier.name} className="w-16 h-16 object-contain mr-4" />
                <div>
                  <h3 className="text-xl font-semibold">{supplier.name}</h3>
                  <p className="text-gray-600">{supplier.location}</p>
                </div>
              </div>
              <p className="text-gray-700 mb-4">{supplier.description}</p>
              <a href="#" className="text-primary hover:underline">View profile</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
  