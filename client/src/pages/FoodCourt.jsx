import Navbar from "../components/Navbar";

function FoodCourt() {

  const teaStalls = [
    {
      name: "Salim Tea Stall",
      location: "College Road"
    },

    {
      name: "Ashwini Tea Stall",
      location: "Gangapur Road"
    },

    {
      name: "Visava Tea",
      location: "Saraf Bazaar"
    }
  ];

  return (
    <>
      <Navbar />

      <div className="container mt-5">
        <h2>Top Rated Tea Stalls in Nashik</h2>

        <div className="row mt-4">

          {
            teaStalls.map((item, index) => (
              <div className="col-md-4" key={index}>

                <div className="card shadow p-3">
                  <h4>{item.name}</h4>
                  <p>{item.location}</p>
                </div>

              </div>
            ))
          }

        </div>
      </div>
    </>
  );
}

export default FoodCourt;