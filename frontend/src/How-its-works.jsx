
import "./How-its-works.css";

import budget from "./assets/How-its-work.png/budget-grade.png";
import couple from "./assets/How-its-work.png/budget-that-syncs-couple-e1560365252699 (3).png";
import appStore from "./assets/How-its-work.png/Download_on_the_App_Store_Badge_US-UK_RGB_blk_092917 (1).svg";
import googlePlay from "./assets/How-its-work.png/en_badge_web_generic (1).png";
import family from "./assets/How-its-work.png/family.svg";
import allocating from "./assets/How-its-work.png/gb-how-it-works-allocating-positive_dk-green-768x486.png";
import logo from "./assets/How-its-work.png/gb-logo.svg";
import parents from "./assets/How-its-work.png/parents.svg";

function HowItWorks({changePage}) {
  return (
    <>
    <div className="how-it-works-page">
      <div id="how_background"></div>
      <div className="container">
        <div className="div1">
          <header className="head1">
            <div className="head">
              <h1 className="heading">
                <div className="image">
                  <a className="tag">
                    <img src={logo} alt="Goodbudget" />
                  </a>
                </div>
              </h1>
            </div>

            <div className="div2">
              <nav>
                <ul>
                  <li><a className="a">How It Works</a></li>
                  <li><a className="b" onClick={()=> changePage("What-You-Get")}>What You Get</a></li>
                  <li><a className="c" onClick={()=> changePage("goodbudget-way")}  >The Goodbudget Way</a></li>
                  <li><a className="d" onClick={()=> changePage("pricing")}>PRICING</a></li>
                  <li><a className="e" onClick={()=> changePage("Log-In")}>LOG IN</a></li>
                  <li><a className="f"  onClick={()=> changePage("Sign-up")} >SIGN UP</a></li>
                </ul>
              </nav>
            </div>
          </header>
        </div>
      </div>

      {/* Second div */}
      <div id="second-div">
        <div style={{ textAlign: "center" }}>
          <h1>How It Works</h1>
        </div>
        <div id="second-div2">
          <p>Envelope budgeting for the modern world</p>
        </div>
      </div>

      {/* Third div */}
      <div className="flex-div1">
        <div id="third-div">
          <div id="third-div1">
            <h1>Become a Goodbudgeter</h1>
          </div>

          <div id="third-div2">
            <p>
              Meet Dave. As the father of a growing family, Dave has a lot to
              keep track of. With Goodbudget, he's able to manage his finances,
              stay on the same page with his family, and spend on what's really
              important in life.
              <br /><br />
              This is his story.
            </p>
          </div>

          <div id="third-div3">
            <a>
              <button onClick={()=>changePage("Sign-up")}>SIGN UP START YOUR STORY</button>
            </a>
          </div>
        </div>

        <div className="img-div1">
          <div id="img1">
            <img src={family} alt="Family" />
          </div>
        </div>
      </div>

      <div className="super-div">

        {/* Fourth div */}
        <div className="m-f-d">
          <div className="forth-div">
            <div className="forth-div1">
              <h2>No more surprises</h2>
            </div>

            <div className="forth-div2">
              <p>
                With the tried-and-true <span>envelope system</span>, Dave is
                never caught off-guard by a bill or sudden expense. Each month
                he takes his paycheck and sets aside what he needs for the
                month.
              </p>
            </div>
          </div>

          <div className="forth-div-3">
            <img src={allocating} alt="Envelope budgeting" />
          </div>
        </div>

        {/* Fifth div */}
        <div className="l-f-d">
          <div className="fifth-div">
            <div className="parents-img">
              <img src={parents} alt="Parents" />
            </div>

            <div className="fifth-div3">
              <div className="fifth-div1">
                <h2>Stay on the same page</h2>
              </div>

              <div className="fifth-div2">
                <p>
                  With a budget that’s shareable across their phones and the
                  web, Dave and his wife Sarah are always on the same page
                  with their spending.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sixth div */}
        <div className="m-f-d">
          <div className="forth-div">
            <div className="forth-div1">
              <h2>Spend on what’s important</h2>
            </div>

            <div className="forth-div2">
              <p>
                With Goodbudget, Dave and Sarah craft a budget that reflects
                their values. They set aside what they need each month, and
                choose how to use the rest based on what's important to them.
              </p>
            </div>
          </div>

          <div className="budget">
            <img src={budget} alt="Budget grade" />
          </div>
        </div>
      </div>

      {/* Seventh div */}
      <div className="started">
        <h2>Get Started Now</h2>
      </div>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <div className="sign-up">
          <a>
            <button className="btn-sign" onClick={()=>changePage("Sign-up")}>SIGN UP</button>
          </a>
        </div>
      </div>

      <div className="ul-li-2">
        <ul style={{ display: "flex", justifyContent: "center" }}>
          <li className="li-1">Available on</li>
          <li className="li-2">
            <i className="fa-brands fa-apple"></i>
          </li>
          <li className="li-3">
            <i className="fa-brands fa-android"></i>
          </li>
        </ul>
      </div>

      <div style={{ textAlign: "right", paddingRight: "200px" }}>
        <img src={couple} alt="Budget syncing" />
      </div>

      {/* Footer */}
      <div style={{ backgroundColor: "#23a455" }}>
        <div className="footer-div">

          {/* Footer column 1 */}
          <div style={{ width: "302px" }}>
            <div>
              <h2>
                <img
                  src={logo}
                  style={{ width: "180px" }}
                  alt="Goodbudget"
                />
              </h2>
            </div>

            <div className="column-span">
              <span>Budget well. Live life. Do good.</span>
            </div>

            <div style={{ marginTop: "20px" }}>
              <p className="col-para">
                A home budget app based on the envelope budget system.
                Available on the Web, Android, and iPhone. Replace your family
                budget planner, worksheet or spreadsheet with software that
                syncs.
              </p>
            </div>

            <div className="social-icons">
              <a href="#" aria-label="Facebook">
                <svg viewBox="0 0 24 24">
                  <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8z" />
                </svg>
              </a>

              <a href="#" aria-label="Twitter">
                <svg viewBox="0 0 24 24">
                  <path d="M22 5.9a8 8 0 0 1-2.4.7 4.2 4.2 0 0 0 1.8-2.3 8.4 8.4 0 0 1-2.7 1 4.2 4.2 0 0 0-7.2 3.8 12 12 0 0 1-8.7-4.4 4.2 4.2 0 0 0 1.3 5.6 4.1 4.1 0 0 1-1.9-.5v.1a4.2 4.2 0 0 0 3.4 4.1 4.2 4.2 0 0 1-1.9.1 4.2 4.2 0 0 0 3.9 2.9A8.4 8.4 0 0 1 1.4 19a11.9 11.9 0 0 0 6.4 1.9c7.7 0 11.9-6.4 11.9-11.9v-.5A8.5 8.5 0 0 0 22 5.9z" />
                </svg>
              </a>

              <a href="mailto:your@email.com" aria-label="Email">
                <svg viewBox="0 0 24 24">
                  <path d="M3 5h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm9 8L3 7v10h18V7z" />
                </svg>
              </a>

              <a href="#" aria-label="Instagram">
                <svg viewBox="0 0 24 24">
                  <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.5-3.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Footer column 2 */}
          <div style={{ width: "200px" }}>
            <div className="explore">
              <h6 style={{ marginBottom: "10px" }}>EXPLORE</h6>
            </div>

            <div className="home-page">
              <ul style={{ display: "block" }}>
                <li>Home</li>
                <li>Home It Works</li>
                <li>What You Get</li>
                <li>The Goodbudget Way</li>
                <li>Reviews</li>
                <li>Budget Podcast</li>
                <li>Blog</li>
                <li>About Us</li>
                <li>Changelog</li>
              </ul>
            </div>
          </div>

          {/* Footer column 3 */}
          <div style={{ width: "245px" }}>
            <div className="explore">
              <h6 style={{ marginBottom: "10px" }}>GET STARTED</h6>
            </div>

            <div className="home-page">
              <ul style={{ display: "block" }}>
                <li>Sign Up</li>
                <li>Log In</li>
                <li>Pricing</li>
                <li>Envelope Budgeting</li>
                <li>How to Make a Budget</li>
                <li>Online Budget Course</li>
                <li>Budgeting Goals</li>
                <li>What is Debt Snowball?</li>
                <li>Kakeibo Budget</li>
                <li>Cash Stuff Your Budget</li>
              </ul>
            </div>
          </div>

          {/* Footer column 4 */}
          <div style={{ width: "167px" }}>
            <div className="explore">
              <h6 style={{ marginBottom: "10px" }}>GET HELP</h6>
            </div>

            <div className="home-page">
              <ul style={{ display: "block" }}>
                <li>User Guide</li>
                <li>Forums</li>
                <li>Refunds</li>
                <li>How To Vedios</li>
                <li>Contact Us</li>
              </ul>
            </div>
          </div>

          {/* Footer column 5 */}
          <div style={{ width: "167px" }}>
            <div className="footer-img">
              <img
                style={{ width: "150px" }}
                src={appStore}
                alt="Download on App Store"
              />

              <img
                style={{ width: "150px" }}
                src={googlePlay}
                alt="Get it on Google Play"
              />
            </div>
          </div>
        </div>

        <div className="footer-div2W">
          <p className="footer-para">
            © 2009–present
            <a> Dayspring Partners </a>
            |
            <a> Terms </a>
            |
            <a> Privacy </a>
            |
            <a> Press Resources</a>
            <br />

            Android, Google Play, and the Google Play logo are trademarks of
            Google LLC. | Apple, Apple logo, iPad, iPhone, iPod touch, iTunes,
            and Podcast Logo are trademarks of Apple Inc., registered in the
            U.S. and other countries. App Store is a service mark of Apple Inc.
            | EEBA, the Easy Envelope Budget Aid, the EEBA mascot, “You can
            keep a budget, EEBA can help,” Goodbudget, the Goodbudget mascot,
            the Goodbudget envelope, and “Budget well. Live life. Do good.”
            are trademarks of Dayspring Technologies, Inc. SPC, a
            <a> San Francisco custom web app development company.</a>
          </p>
        </div>
      </div>
      </div>
    </>
  );
}

export default HowItWorks;