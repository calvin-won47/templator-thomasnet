
import SupplierDirectory from '../components/SupplierDirectory'

export default function SuppliersPage() {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">Suppliers</h1>
        <SupplierDirectory />
      </div>
    </div>
  )
}
  