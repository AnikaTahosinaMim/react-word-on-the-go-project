import React, { useState } from "react";
import "./country.css";
const Country = ({ country, handleVsisitedCountry, handleVisitedFlag }) => {
  // console.log(handleVsisitedCountry);
  // console.log(country.flags.flags.png);
  // console.log(country.cca3.cca3);
  // console.log(country.name.common);

  const [visited, setVisited] = useState(false);
  const handleBtn = () => {
    // if (visited) {
    //   setVisited(false);
    // } else {
    //   setVisited(true);
    // }
    // option-2
    // setVisited(visited ? false : true)
    // option-3
    setVisited(!visited);
    handleVsisitedCountry(country);
  };

  return (
    <div className="country">
      <img src={country.flags.flags.png} alt="" />
      <h2>Country Name : {country.name.common}</h2>
      <p>population : {country.population.population}</p>
      <p>religion : {country.region.region}</p>
      <p>
        Area : {country.area.area}{" "}
        {country.area.area > 3000 ? "Big Country" : "small country"}
      </p>
      {/* <p>Languages: {Object.values(country.languages).join(", ")}</p> */}
      <h3>capital : {country.capital.capital} </h3>
      <button onClick={handleBtn} className={`btn ${visited && "btn-visited"}`}>
        {visited ? "visited" : "not visited"}
      </button>
      <button
        onClick={() => {
          handleVisitedFlag(country.flags.flags.png);
        }}
      >
        visited flags
      </button>
    </div>
  );
};

export default Country;
