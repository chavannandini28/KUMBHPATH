import Navbar from "../components/Navbar";

function Emergency() {
  return (
    <>
      <Navbar />

      <div className="container mt-5">
        <h2 className="mb-4">
          Emergency Helpline Numbers
        </h2>

        <div className="row">

          <div className="col-md-3">
            <div className="card p-4 text-center shadow">
              <h3>Police</h3>
              <h1>112</h1>

              <button className="btn btn-primary">
                Call Now
              </button>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card p-4 text-center shadow">
              <h3>Ambulance</h3>
              <h1>108</h1>

              <button className="btn btn-danger">
                Call Now
              </button>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card p-4 text-center shadow">
              <h3>Fire Brigade</h3>
              <h1>101</h1>

              <button className="btn btn-warning">
                Call Now
              </button>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card p-4 text-center shadow">
              <h3>Help Desk</h3>
              <h1>24/7</h1>

              <button className="btn btn-success">
                View
              </button>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}

export default Emergency;