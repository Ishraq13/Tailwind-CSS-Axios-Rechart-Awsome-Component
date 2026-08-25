import { Suspense } from "react";
import "./App.css";
import Daisy from "./component/DaisyNav/Daisy";
import NavBar from "./component/DaisyNav/Navbar/NavBar";
import PricingOptions from "./component/PricingOptions/PricingOptions";
import StudentsChart from "./component/Rechart/StudentsChart";
import MarksChart from "./component/MarksChart/MarksChart";
import axios from "axios";


const pricingPromise = fetch('pricingData.json').then((res) => res.json());

const marksPromise = axios.get('marksData.json');


function App() {
  return (
    <>
      <header>
        <NavBar></NavBar>
        {/* <Daisy></Daisy> */}
      </header>
      <main>
        <Suspense
          fallback={
            <span className="loading loading-spinner loading-lg"></span>
          }
        >
          <PricingOptions pricingPromise={pricingPromise}></PricingOptions>
        </Suspense>

        <Suspense fallback={<span className="loading loading-spinner loading-lg"></span>}>
          <MarksChart marksPromise={marksPromise}></MarksChart>
        </Suspense>

        <StudentsChart></StudentsChart>

      </main>
    </>
  );
}

export default App;
