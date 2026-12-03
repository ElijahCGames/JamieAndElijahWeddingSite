import { useLayoutEffect, useState } from "react";
import jandE from "./assets/JandE.svg";
import discoBall from "./assets/DiscoBall.svg";
import styledMap from "./assets/StyledMap.svg";
import "./App.css";

function App() {
  const [headers, setHeaders] = useState([] as HTMLHeadingElement[]);

  useLayoutEffect(() => {
    async function getHeaders() {
      await setHeaders(Array.from(document.getElementsByTagName("h2")));
    }
    getHeaders();
  }, []);

  return (
    <div className="app">
      <nav className="navBar">
        <p
          className="navButton"
          onClick={() => {
            scrollTo({
              top: 0,
              behavior: "smooth",
            });
          }}
        >
          Home
        </p>
        {headers.map((header: HTMLHeadElement) => (
          <p
            className="navButton"
            onClick={() => {
              header.scrollIntoView({
                behavior: "smooth",
                block: "center",
              });
            }}
          >
            {header.textContent}
          </p>
        ))}
      </nav>
      <div className="hero">
        <div className="discoContainer">
          <img src={discoBall} className="discoBall" />
        </div>
        <div className="heroCol">
          <div>
            <img src={jandE} className="mainImage" />
            <h1>A first dance to love!</h1>
            <h3>Saturday • August • 21st • 2027</h3>
            <h3>Peabody, MA</h3>
          </div>
        </div>
      </div>
      <div className="mainCol">
        <div className="scheduleSection">
          <h2>Schedule</h2>
          <h3>Ceremony</h3>
          <h3>The Bell Inn Tavern</h3>
          <p>2 Washington St Suite 200, Peabody, MA 01960</p>
          <p>A 4 minute walk</p>
          <h3>Reception and Party</h3>
          <h3>Olio</h3>
          <p>43 Main St, Peabody, MA 01960</p>
        </div>
        <div>
          <h2>RSVP Coming Soon!</h2>
        </div>
        <div>
          <h2>Travel</h2>
          <img src={styledMap} />
        </div>
        <div>
          <h2>Accommodations</h2>
        </div>
        <div>
          <h2>Local Recommendations</h2>
        </div>
        <div>
          <h2>Gift Registry</h2>
        </div>
        <div>
          <h2>FAQ</h2>
        </div>
      </div>
    </div>
  );
}

export default App;
