export default function Home({ setPage }) {
  return (
    <>
      <section className="hero-section d-flex align-items-center text-center text-md-start">
        <div className="container">
          <h1 className="display-3 fw-bold text-uppercase">Train Hard. Stay Strong.</h1>
          <p className="lead">Premium gym equipment for your fitness journey</p>
          <button className="btn btn-danger btn-lg" onClick={() => setPage('shop')}>
            Start Now
          </button>
        </div>
      </section>

      <section className="py-5 text-center">
        <div className="container">
          <h2 className="mb-4">Why Choose FitZone</h2>
          <div className="row g-4">
            <div className="col-md-4"><div className="feature-card p-4">Premium Equipment</div></div>
            <div className="col-md-4"><div className="feature-card p-4">Best Prices</div></div>
            <div className="col-md-4"><div className="feature-card p-4">Fast Delivery</div></div>
          </div>
        </div>
      </section>
    </>
  );
}