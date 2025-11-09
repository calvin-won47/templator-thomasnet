
export default function ProductCategoryList() {
  const categories = [
    {
      name: 'Fasteners',
      subcategories: ['Screws', 'Bolts', 'Nuts', 'Washers', 'Rivets']
    },
    {
      name: 'Bearings',
      subcategories: ['Ball Bearings', 'Roller Bearings', 'Linear Bearings', 'Mounting Units']
    },
    {
      name: 'Electrical',
      subcategories: ['Connectors', 'Switches', 'Relays', 'Circuit Breakers']
    },
    {
      name: 'Plastics',
      subcategories: ['Sheets', 'Rods', 'Tubes', 'Films']
    },
  ]

  return (
    <div className="space-y-6">
      {categories.map((category) => (
        <div key={category.name} className="bg-white p-6 rounded-lg shadow-sm">
          <h2 className="text-xl font-semibold mb-4">{category.name}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {category.subcategories.map((subcategory) => (
              <a 
                key={subcategory} 
                href="#" 
                className="block p-3 border rounded hover:bg-gray-50 hover:border-primary"
              >
                {subcategory}
              </a>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
  