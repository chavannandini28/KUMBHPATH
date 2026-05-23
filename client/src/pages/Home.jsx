import Navbar from "../components/Navbar";

function Home() {
  return (
    <>
      <Navbar />

      <div className="hero-section text-center text-white">
        <h1>Kumbh Mela 2027 - Nashik</h1>
        <p>Your Smart Guide for Kumbh Mela</p>
      </div>

      <div className="container mt-5">
        <div className="row">

          <div className="col-md-3">
            <div className="card shadow">
              <img
                src="https://cdn-icons-png.flaticon.com/512/854/854878.png"
                className="card-img-top"
              />

              <div className="card-body text-center">
                <h5>How To Reach</h5>
                <button className="btn btn-primary">
                  View Details
                </button>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow">
              <img
                src="https://cdn-icons-png.flaticon.com/512/139/139899.png"
                className="card-img-top"
              />

              <div className="card-body text-center">
                <h5>Accommodation</h5>
                <button className="btn btn-primary">
                  View Details
                </button>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow">
              <img
                src="https://cdn-icons-png.flaticon.com/512/684/684908.png"
                className="card-img-top"
              />

              <div className="card-body text-center">
                <h5>Tourist Places</h5>
                <button className="btn btn-primary">
                  View Details
                </button>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow">
              <img
                src="https://cdn-icons-png.flaticon.com/512/3075/3075977.png"
                className="card-img-top"
              />

              <div className="card-body text-center">
                <h5>Food Court</h5>
                <button className="btn btn-primary">
                  View Details
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}

export default Home;