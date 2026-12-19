import "./Welcome.css";

import logo from "./assets/welcome.png/GB-logo.png";
import iphone from "./assets/welcome.png/iphone.png";
import lady from "./assets/welcome.png/lady.svg";
import grocery from "./assets/welcome.png/main-grocery-store-1-768x533.png";
import budgeting from "./assets/welcome.png/ic-budgeting-that-works.svg";
import couple from "./assets/welcome.png/whatyouget-sync-and-share-couple-768x643.png";
import savings from "./assets/welcome.png/ic-save-for-big-expenses.svg";
import debt from "./assets/welcome.png/ic-pay-off-debt.svg";
import appStore from "./assets/welcome.png/Download_on_the_App_Store_Badge_US-UK_RGB_blk_092917.svg";
import playStore from "./assets/welcome.png/en_badge_web_generic.png";
import laptop from "./assets/welcome.png/laptop3.png";
import iphone2 from "./assets/welcome.png/iphone (1).png";
import android from "./assets/welcome.png/android-v2.png";
import guardian from "./assets/welcome.png/logo-guardian.png";
import huffpost from "./assets/welcome.png/huffpost-logo-ConvertImage.png";
import forbes from "./assets/welcome.png/logo-forbes.png";
import abcnews from "./assets/welcome.png/logo-abcnews.png";
import usatoday from "./assets/welcome.png/logo-usatoday.png";
import boston from "./assets/welcome.png/logo-bostonglobe.png";
import cnet from "./assets/welcome.png/logo-cnet.png";
import budgetCouple from "./assets/welcome.png/budget-that-syncs-couple-e1560365252699.png";
import footerLogo from "./assets/welcome.png/gb-logo.svg";

function Welcome({ onSignup, changePage }){
  return (
    <>
        <div className="welcome-page">
      <div className="container">
        <div className="div1">
          <header className="head1">
            <div className="head">
              <h1 className="heading">
                <div className="image">
                  <a className="tag">
                    <img src={logo} alt="Goodbudget logo" />
                  </a>
                </div>
              </h1>
            </div>

            <div className="div2">
              <nav>
                <ul>
                  <li>
                    <a  className="a" onClick={()=> changePage("how-it-works")}>
                      How It Works
                    </a>
                  </li>
                  <li>
                    <a  className="b" onClick={()=> changePage("What-You-Get")}>
                      What You Get
                    </a>
                  </li>
                  <li>
                    <a className="c" onClick={()=> changePage("goodbudget-way")}>The Goodbudget Way</a>
                  </li>
                  <li>
                    <a className="d" onClick={()=> changePage("pricing")}>PRICING</a>
                  </li>
                  <li>
                    <a className="e" onClick={()=>changePage("Log-In") }>LOG IN</a>
                  </li>
                  <li>
                    <a className="f" onClick={()=> changePage("Sign-up") }>SIGN UP</a>
                  </li>
                </ul>
              </nav>
            </div>
          </header>
        </div>
      </div>

      <div className="container2">
        <div className="info">
          <h1 className="href">Budget with a why</h1>
          <div className="html">
            Spend, save, and give toward what's important in life
          </div>
        </div>
      </div>

      <div className="newdiv1">
        <div className="image2">
          <img src={iphone} alt="Goodbudget on iPhone" />
        </div>

        <div className="newparent">
          <div className="center">
            <button className="button1" onClick={() => changePage("signup")}>
  CREATE YOUR GOODBUDGET
</button>
          </div>

          <div className="container3">
            <ul style={{ justifyContent: "center" }}>
              <li>
                <span className="smal2">Budget tracking app available on</span>
              </li>
              <li>
                <i
                  className="fa-brands fa-apple"
                  style={{
                    marginLeft: "5px",
                    fontSize: "22px",
                    color: "rgb(57, 163, 98)",
                  }}
                ></i>
              </li>
              <li>
                <i
                  className="fa-brands fa-android"
                  style={{
                    marginLeft: "5px",
                    fontSize: "22px",
                    color: "rgb(57, 163, 98)",
                  }}
                ></i>
              </li>
            </ul>
          </div>

          <div className="imagesbox">
            <div className="olddiv2">
              <img src={lady} alt="" />
            </div>
            <div className="images5">
              <img src={grocery} alt="" />
            </div>
          </div>
        </div>
      </div>

      <div className="big-div">
        <div className="head-div">
          <h1 className="head2">How it works</h1>
        </div>

        <div className="p-div">
          <div>
            <p>
              Goodbudget is a budget tracker for the modern age. Say no more to
              carrying paper envelopes. This virtual budget program keeps you on
              track with family and friends with the time-tested envelope
              budgeting method.
            </p>
          </div>

          <div className="btndiv">
            <button className="btn">LEARN MORE</button>
          </div>
        </div>
      </div>

      <div className="Body-div">
        <div className="small-div">
          <h3 className="small-head">Great budget software</h3>
        </div>

        <div className="body2-div">
          <div className="aaa">
            <div className="head4-div">
              <h4>
                Budgeting
                <br />
                that works
              </h4>
              <div className="small-image-div">
                <img src={budgeting} alt="" />
              </div>
            </div>
          </div>

          <div className="aaa">
            <div className="head4-div">
              <h4>
                Sync & share
                <br />
                budgets
              </h4>
            </div>
            <div className="second-img">
              <img src={couple} alt="" />
            </div>
          </div>

          <div className="aaa">
            <div className="head4-div">
              <h4>
                Save for
                <br />
                big expenses
              </h4>
            </div>
            <div className="small-image-div">
              <img src={savings} alt="" />
            </div>
          </div>

          <div className="aaa">
            <div className="head4-div">
              <h4>
                Pay off
                <br />
                debt
              </h4>
            </div>
            <div className="small-image-div">
              <img src={debt} alt="" />
            </div>
          </div>
        </div>
      </div>

      <div className="Div-Button">
        <button>PRODUCTS FEATURES</button>
      </div>

      <div className="biggggggg-div">
        <div className="divvvvvv">
          <div className="head-container">
            <h2>
              Budget software
              <br />
              built for daily life
            </h2>
          </div>

          <div className="span-div">
            <span>Get Goodbudget iPhone and Android Apps</span>
          </div>

          <div className="little-div">
            <div className="Apple-img">
              <img src={appStore} alt="Download on the App Store" />
            </div>
            <div className="Apple-img2">
              <img src={playStore} alt="Get it on Google Play" />
            </div>
          </div>
        </div>

        <div className="img-div3">
          <div className="laptop-img">
            <img src={laptop} alt="Goodbudget on laptop" />
          </div>
          <div className="iphone-img">
            <img src={iphone2} alt="Goodbudget on iPhone" />
          </div>
          <div className="android-img">
            <img src={android} alt="Goodbudget on Android" />
          </div>
        </div>
      </div>

      <div className="d22">
        <div className="again-div">
          <div className="again-head">
            <h2>Latest news</h2>
            <span>SEE MORE BLOG POSTS › </span>
          </div>
          <div className="again-span">
            <span>Read the latest blog posts</span>
          </div>
        </div>

        <div className="coms-div">
          <div className="com1">
            <div className="com1-span">
              <span>April 17, 2026</span>
            </div>
            <div className="diver">
              <h3>
                <a>Stay Ahead of the Curve with Running Balances on iPhone</a>
              </h3>
            </div>
            <div className="sp-div">
              <span className="sp">
                No more surprises in your Envelopes or Accounts Will...
              </span>
            </div>
            <div className="c-div">
              <a>READ MORE &gt; </a>
            </div>
          </div>

          <div className="com1">
            <div className="com1-span">
              <span>March 12, 2026</span>
            </div>
            <div className="diver">
              <h3>
                <a>
                  Goodbudget (finally) imports your pending transactions on
                  Premium!
                </a>
              </h3>
            </div>
            <div className="sp-div">
              <span className="sp">
                See your transactions sooner If you’re using the Premium...
              </span>
            </div>
            <div className="a-div">
              <a>READ MORE &gt; </a>
            </div>
          </div>

          <div className="com1">
            <div className="com1-span">
              <span>December 16, 2025</span>
            </div>
            <div className="diver">
              <h3>
                <a>Thank You</a>
              </h3>
            </div>
            <div className="sp-div">
              <span className="sp">
                Dear Goodbudgeter, As we reflect on this past year,...
              </span>
            </div>
            <div className="b-div">
              <a>READ MORE &gt; </a>
            </div>
          </div>

          <div className="com1">
            <div className="com1-span">
              <span>November 30, 2025</span>
            </div>
            <div className="diver">
              <h3>
                <a>2025 Goodbudget Features Recap</a>
              </h3>
            </div>
            <div className="sp-div">
              <span className="sp">
                The Goodbudget team has been hard at work this...
              </span>
            </div>
            <div className="d-div">
              <a>READ MORE &gt; </a>
            </div>
          </div>
        </div>
      </div>

      <div className="again-div2">
        <div className="again-head">
          <h2>The Goodbudget Way</h2>
          <span>SEE MORE TIPS & TOOLS › </span>
        </div>
        <div className="again-span">
          <span>Featured tips and tools to improve your budget</span>
        </div>
      </div>

      <div className="s11">
        <div className="com1 com2">
          <div className="com1-span">
            <span>Article</span>
          </div>
          <div className="diver">
            <h3>
              <a>New to irregular paychecks? Start here.</a>
            </h3>
          </div>
          <div className="sp-div">
            <span className="sp">
              Like so many things in life, our income situations can change.
              Sometimes...
            </span>
          </div>
          <div className="e-div">
            <a>READ MORE &gt; </a>
          </div>
        </div>

        <div className="com1 com2">
          <div className="com1-span">
            <span>Article</span>
          </div>
          <div className="diver">
            <h3>
              <a>How to Create a Lean Version of Your Budget</a>
            </h3>
          </div>
          <div className="sp-div">
            <span className="sp">
              We’ve talked before about creating emergency funds and plans so
              that you’re...
            </span>
          </div>
          <div className="f-div">
            <a>READ MORE &gt; </a>
          </div>
        </div>

        <div className="com1 com2">
          <div className="com1-span">
            <span>course</span>
          </div>
          <div className="diver">
            <h3>
              <a>GB 101: Budget Bootcamp</a>
            </h3>
          </div>
          <div className="sp-div">
            <span className="sp">
              New to budgeting? Never had a budget that really worked? Start
              with Goodbudget 101, where we’ll walk you through creating...
            </span>
          </div>
          <div className="n-div">
            <a>READ MORE &gt; </a>
          </div>
        </div>

        <div className="com1 com2">
          <div className="com1-span">
            <span>podcast</span>
          </div>
          <div className="diver">
            <h3>
              <a>Creating a debt payoff plan</a>
            </h3>
          </div>
          <div className="sp-div">
            <span className="sp">
              Taking the plunge into paying off debt can be intimidating.
              Especially when you owe a lot. Karisa can relate to...
            </span>
          </div>
          <div className="dd-div">
            <a>READ MORE &gt; </a>
          </div>
        </div>
      </div>

      <div id="another-div-big">
        <div className="div-15">
          <div className="img12 right">
            <a>
              <img src={guardian} alt="The Guardian" />
            </a>
          </div>
          <div className="img12 right">
            <a>
              <img src={huffpost} alt="HuffPost" />
            </a>
          </div>
          <div className="img12 middle">
            <a>
              <img src={forbes} alt="Forbes" />
            </a>
          </div>
          <div className="img13 middle">
            <a>
              <img src={abcnews} alt="ABC News" />
            </a>
          </div>
          <div className="img11 middle">
            <a>
              <img src={usatoday} alt="USA Today" />
            </a>
          </div>
          <div className="img11">
            <a>
              <img src={boston} alt="Boston Globe" />
            </a>
          </div>
          <div className="img12">
            <a>
              <img src={cnet} alt="CNET" />
            </a>
          </div>
        </div>

        <div className="div17">
          <div className="ooo">
            <p className="ppp">
              Love this. Perfect tool. So excited to have everything in one
              place and in the palm of my hand.
            </p>
          </div>
          <div className="again-div3">
            <div className="ddd-big">
              <span className="sss1">PATRICK FROM GOOGLE PLAY</span>
            </div>
          </div>
        </div>
      </div>

      <div className="started">
        <h2>Get Started Now</h2>
      </div>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <div className="sign-up">
          <a>
            <button className="btn-sign" onClick={()=>changePage("Sign-up") }>
              SIGN UP
            </button>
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

      <div className="budget-image">
        <img src={budgetCouple} alt="Couple using Goodbudget" />
      </div>

      <div style={{ backgroundColor: "#23a455" }}>
        <div className="footer-div">
          <div style={{ width: "302px" }}>
            <div>
              <h2>
                <img
                  src={footerLogo}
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
                A home budget app based on the envelope budget system. Available
                on the Web, Android, and iPhone. Replace your family budget
                planner, worksheet or spreadsheet with software that syncs.
              </p>
            </div>

            <div className="a-tags">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  width: "188px",
                }}
              >
                <a
                  className="a-1"
                  style={{
                    padding: "10px",
                    borderRadius: "100px",
                    backgroundColor: "rgba(255, 255, 255, 0.3)",
                  }}
                >
                  <i
                    style={{ color: "white", width: "16px" }}
                    className="fa-brands fa-facebook-f"
                  ></i>
                </a>
                <a
                  className="a-2"
                  style={{
                    padding: "10px",
                    borderRadius: "100px",
                    backgroundColor: "rgba(255, 255, 255, 0.3)",
                  }}
                >
                  <i
                    style={{ color: "white", width: "16px" }}
                    className="fa-brands fa-twitter"
                  ></i>
                </a>
                <a
                  className="a-3"
                  style={{
                    padding: "10px",
                    borderRadius: "100px",
                    backgroundColor: "rgba(255, 255, 255, 0.3)",
                  }}
                >
                  <i
                    style={{ color: "white", width: "16px" }}
                    className="fa-solid fa-envelope"
                  ></i>
                </a>
                <a
                  className="a-4"
                  style={{
                    padding: "10px",
                    borderRadius: "100px",
                    backgroundColor: "rgba(255, 255, 255, 0.3)",
                  }}
                >
                  <i
                    style={{ color: "white", width: "16px" }}
                    className="fa-brands fa-square-instagram"
                  ></i>
                </a>
              </div>
            </div>
          </div>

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

          <div style={{ width: "167px" }}>
            <div className="footer-img">
              <img style={{ width: "150px" }} src={appStore} alt="App Store" />
              <img
                style={{ width: "150px" }}
                src={playStore}
                alt="Google Play"
              />
            </div>
          </div>
        </div>

        <div className="footer-div2W">
          <p className="footer-para">
            © 2009–present <a>Dayspring Partners</a> | <a>Terms</a> |{" "}
            <a>Privacy</a> | <a>Press Resources</a>
            <br />
            Android, Google Play, and the Google Play logo are trademarks of
            Google LLC. | Apple, Apple logo, iPad, iPhone, iPod touch, iTunes,
            and Podcast Logo are trademarks of Apple Inc., registered in the
            U.S. and other countries. App Store is a service mark of Apple Inc.
            | EEBA, the Easy Envelope Budget Aid, the EEBA mascot, “You can keep
            a budget, EEBA can help,” Goodbudget, the Goodbudget mascot, the
            Goodbudget envelope, and “Budget well. Live life. Do good.” are
            trademarks of Dayspring Technologies, Inc. SPC, a
            <a>San Francisco custom web app development company.</a>
          </p>
        </div>
      </div>
         </div>
    </>
 
  );
}

export default Welcome;
