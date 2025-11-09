
export default function SupplierDirectory() {
  const suppliers = [
    {
      name: 'ABC Manufacturing',
      location: 'Chicago, IL',
      capabilities: 'CNC Machining, Fabrication',
      employees: '50-99',
      established: '1995'
    },
    {
      name: 'XYZ Industrial',
      location: 'Houston, TX',
      capabilities: 'Metal Stamping, Welding',
      employees: '100-249',
      established: '1982'
    },
    {
      name: 'Global Parts Co.',
      location: 'New York, NY',
      capabilities: 'Distribution, Logistics',
      employees: '250-499',
      established: '1978'
    },
    {
      name: 'Precision Components',
      location: 'Los Angeles, CA',
      capabilities: 'Plastic Injection Molding',
      employees: '20-49',
      established: '2005'
    },
  ]

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      <div className="grid grid-cols-12 bg-gray-100 p-4 font-semibold">
        <div className="col-span-4">Company Name</div>
        <div className="col-span-2">Location</div>
        <div className="col-span-3">Capabilities</div>
        <div className="col-span-2">Employees</div>
        <div className="col-span-1">Est.</div>
      </div>
      {suppliers.map((supplier) => (
        <div key={supplier.name} className="grid grid-cols-12 p-4 border-b hover:bg-gray-50">
          <div className="col-span-4 font-medium text-primary">
            <a href="#" className="hover:underline">{supplier.name}</a>
          </div>
          <div className="col-span-2">{supplier.location}</div>
          <div className="col-span-3">{supplier.capabilities}</div>
          <div className="col-span-2">{supplier.employees}</div>
          <div className="col-span-1">{supplier.established}</div>
        </div>
      ))}
    </div>
  )
}
  