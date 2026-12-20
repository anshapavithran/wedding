import React from "react";
import "./App.css";
import Countdown from "./components/Countdown";

function App() {

    const weddingDate = "2026-12-28T12:00:00+05:30";

    return (
        <div className="invitation">

            <div className="hero-section">

              

                <Countdown weddingDate={weddingDate} />

                

            </div>

        </div>
    );
}

export default App;