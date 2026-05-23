import Navbar from "../components/Navbar";
import { useState } from "react";

function Travel() {

  const [city, setCity] = useState("");

  const getRoute = () => {
    alert(`Showing route from ${city} to Nashik`);
  };

  return (
    <>
      <Navbar />

      <div className="container mt-5">

        <h2>How To Reach Nashik</h2>

        <input
          type="text"
          className="form-control mt-3"
          placeholder="Enter City Name"
          onChange={(e) => setCity(e.target.value)}
        />

        <button
          className="btn btn-warning mt-3"
          onClick={getRoute}
        >
          Get Routes Info
        </button>

      </div>
    </>
  );
}

export default Travel;