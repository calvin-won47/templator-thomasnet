
import ProductCategoryList from '../components/ProductCategoryList'

export default function ProductsPage() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">Products</h1>
        <ProductCategoryList />
      </div>
    </div>
  )
}
  