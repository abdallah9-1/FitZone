export default function Plans() {
  return (
    <section className="container py-5 text-center min-page-height">
      <h1 className="mb-4">Workout Plans</h1>

      <div className="row g-4">
        <div className="col-md-4">
          <div className="plan-card p-4">
            <h3>Beginner</h3>
            <p>3 days full body training</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="plan-card p-4">
            <h3>Muscle Gain</h3>
            <p>5 days strength program</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="plan-card p-4">
            <h3>Fat Loss</h3>
            <p>Cardio + HIIT training</p>
          </div>
        </div>
      </div>
    </section>
  );
}