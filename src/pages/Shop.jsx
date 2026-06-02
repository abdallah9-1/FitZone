const products = [
  {
    name: 'Dumbbells',
    price: '$90',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Barbell',
    price: '$140',
    image: 'https://images.unsplash.com/photo-1596357395217-80de13130e92?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Weight Plates',
    price: '$110',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=80'
  }
];

export default function Shop() {
  return (
    <section className="container py-5 text-center min-page-height">
      <h1 className="mb-4">Fitness Equipment</h1>

      <div className="row g-4">
        {products.map((product) => (
          <div className="col-md-4" key={product.name}>
            <div className="card product-card bg-black text-white h-100">
              <img src={product.image} className="card-img-top product-image" alt={product.name} />
              <div className="card-body">
                <h5>{product.name}</h5>
                <p className="text-danger fw-bold">{product.price}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}