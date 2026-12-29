import { useLayoutEffect, useState } from "react";
import jandE from "./assets/JandE.svg";
import discoBall from "./assets/Disco.svg";
import styledMap from "./assets/StyledMap.svg";
import navButton from "./assets/NavButton.svg";
import "./App.css";

function App() {
  const [headers, setHeaders] = useState([] as HTMLHeadingElement[]);
  const [showNav, setShowNav] = useState(true);

  useLayoutEffect(() => {
    async function getHeaders() {
      await setHeaders(Array.from(document.getElementsByTagName("h2")));
    }
    getHeaders();
  }, []);

  return (
    <div className="app">
      <button className="navOpenButton" onClick={() => setShowNav(!showNav)}>
        <img src={navButton} className="navOpenButtonImage" />
      </button>
      {showNav && (
        <nav className="navBar">
          <p
            className="navButton"
            onClick={() => {
              scrollTo({
                top: 0,
                behavior: "smooth",
              });
              setShowNav(false);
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
                setShowNav(false);
              }}
            >
              {header.textContent}
            </p>
          ))}
        </nav>
      )}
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
          <h2>Venues</h2>
          <hr />
          <h3>Ceremony</h3>
          <h3>The Bell Inn Tavern</h3>
          <p>2 Washington St Suite 200, Peabody, MA 01960</p>
          <h3>Reception and Party</h3>
          <h3>Olio</h3>
          <p>43 Main St, Peabody, MA 01960</p>
        </div>
        <div>
          <h2>RSVP Coming Soon!</h2>
        </div>
        <div>
          <h2>Travel and Recommendations</h2>
          <div>
            <h3>Travel</h3>
            <p>
              We're pleased to invite you to Massachusett's North Shore and the
              Greater Boston area for our wedding. The wedding will be based in
              the historic downtown of Peabody (pronounced Pee-buh-dee, there
              will be a test on that). Our ceremony will be held on the patio of
              the Bell Inn and Tavern, a site dating back to 1757 with the
              current building being 130 years old. Our reception will be at
              Olio, just a block down Main Street, a refurbished venue
              originally built as a Vaudeville house and movie theater.
            </p>
          </div>
          <img src={styledMap} className="styledMap" />
        </div>
        <div>
          <p>
            Peabody is 30 minutes north of Boston by car. If coming by train the
            Newburyport/Rockport commuter rail line runs from North Station to
            Salem 2 miles east of Peabody.
          </p>
          <p>
            For those joining us from outside of Massachusetts, you can get to
            Boston from Boston Logan Airport, using Northeast Corridor Amtrack
            service, or driving in. Boston is a 4 hour drive from New York City
            and a 5 hour flight from Los Angeles.
          </p>
          <h3>Recommendations</h3>
          <h4>North Shore</h4>
          <h4>Boston and Cambridge</h4>
          <h4>New England Day Trips</h4>
        </div>
        <div>
          <h2>Accommodations</h2>
        </div>
        <div>
          <h2>Gift Registry</h2>
        </div>
        <div>
          <h2>Questions and Answers</h2>
        </div>
      </div>
    </div>
  );
}

export default App;
