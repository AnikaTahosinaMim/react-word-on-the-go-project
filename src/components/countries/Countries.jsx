import React, { use, useState } from "react";
import Country from "../country/country";
import "./countries.css";

const Countries = ({ loaddataCountry }) => {
  const countriesData = use(loaddataCountry);
  const countries = countriesData.countries;
  // const [visitedCountry, setVisitedCountry] = useState([]);
  const [visitedCountry, setVisitedCountry] = useState([]);
  const [visitedFlags, setVisitedflags] = useState([]);
  const handleVsisitedCountry = (country) => {
    const newVisited = [...visitedCountry, country];
    setVisitedCountry(newVisited);
    console.log("visited country click", country);
  };
  const handleVisitedFlag = (flags) => {
    console.log("click flags ", flags);
    const newVisitedFlags = [...visitedFlags, flags];
    setVisitedflags(newVisitedFlags);
  };

  // console.log(countries);
  return (
    <div>
      <h2>Countries = {countries.length}</h2>
      <h3>total visited country {visitedCountry.length}</h3>
      <h3>total visited flags {visitedFlags.length}</h3>
      {visitedCountry.map((country) => (
        <li>{country.name.common}</li>
      ))}
      <div>
        {visitedFlags.map((flag) => (
          <img src={flag}></img>
        ))}
      </div>
      <div className="countries">
        {countries.map((country) => (
          <Country
            country={country}
            key={country.cca3.cca3}
            handleVsisitedCountry={handleVsisitedCountry}
            handleVisitedFlag={handleVisitedFlag}
          ></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
