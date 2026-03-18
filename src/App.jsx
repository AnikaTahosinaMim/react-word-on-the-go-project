import { Suspense } from "react";
import "./App.css";
import Countries from "./components/countries/Countries";
const loaddataCountry = fetch(
  "https://openapi.programming-hero.com/api/all",
).then((res) => res.json());

function App() {
  return (
    <>
      <Suspense fallback={<p>travaling......</p>}>
        <Countries loaddataCountry={loaddataCountry}></Countries>
      </Suspense>
    </>
  );
}

export default App;
