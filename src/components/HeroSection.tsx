
export default function HeroSection() {
  return (
    <section className="bg-primary text-white py-16">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl font-bold mb-6">Find the Right Industrial Suppliers</h1>
        <p className="text-xl mb-8">Source products from thousands of industrial manufacturers</p>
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
  