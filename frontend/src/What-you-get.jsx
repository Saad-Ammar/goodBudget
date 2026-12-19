import "./What-you-get.css";

import logoWhite from "./assets/What-you-get.png/GB-logo-wht.png";
import logo from "./assets/What-you-get.png/gb-logo.svg";

import budgeting from "./assets/What-you-get.png/budgeting-that-works.png";
import syncCouple from "./assets/What-you-get.png/whatyouget-sync-and-share-couple.png";
import saveExpenses from "./assets/What-you-get.png/save-for-big-expenses.png";
import payDebt from "./assets/What-you-get.png/pay-off-debt.png";

import couple from "./assets/What-you-get.png/budget-that-syncs-couple-e1560365252699.png";

import appStore from "./assets/What-you-get.png/Download_on_the_App_Store_Badge_US-UK_RGB_blk_092917.svg";
import googlePlay from "./assets/What-you-get.png/en_badge_web_generic-300x89.png";

function WhatYouGet({changePage}) {
  return (
    <>
    <div className="What_you_div">
      <div className="container">
        <div className="div1">
          <header className="head1">
            <div className="head">
              <h1 className="heading">
                <div className="image">
                  <a className="tag">
                    <img src={logoWhite} alt="Goodbudget" />
                  </a>
                </div>
              </h1>
            </div>

            <div className="div2">
              <nav>
                <ul>
                  <li><a  className="a" onClick={()=> changePage("how-it-works")}>How It Works</a></li>
                  <li><a className="b">What You Get</a></li>
                  <li><a className="c" onClick={()=> changePage("goodbudget-way")}>The Goodbudget Way</a></li>
                  <li><a className="d" onClick={()=> changePage("pricing")}>PRICING</a></li>
                  <li><a className="e" onClick={()=> changePage("Log-In")}>LOG IN</a></li>
                  <li><a className="f" onClick={()=> changePage("Sign-up")}>SIGN UP</a></li>
                </ul>
              </nav>
            </div>
          </header>
        </div>
      </div>

      {/* Second div */}
      <div id="second-div">
        <div style={{ textAlign: "center" }}>
          <h1>What You Get</h1>
        </div>

        <div id="second-div2">
          <p>Budgeting software you’ll love</p>
        </div>
      </div>

      {/* Third div */}
      <div className="third_div">
        <div>
          <div className="h_1">
            <h3>Budgeting<br />that works</h3>
          </div>

          <div className="img2">
            <img src={budgeting} alt="Budgeting that works" />
          </div>

          <div className="p1">
            <p>
              Based on the <a><span className="span1">envelope budgeting method</span></a> – a time-tested system that works!
            </p>
          </div>
        </div>

        <div>
          <div className="h_1">
            <h3>Sync & share<br />budgets</h3>
          </div>

          <div className="img3">
            <img src={syncCouple} alt="Sync and share budgets" />
          </div>

          <div className="p1">
            <p>Put your budget into action with the people who matter most.</p>
          </div>
        </div>

        <div>
          <div className="h_1">
            <h3>Save for<br />big expenses</h3>
          </div>

          <div className="img2">
            <img src={saveExpenses} alt="Save for big expenses" />
          </div>

          <div className="p1">
            <p>
              Plan ahead and be prepared.<br />
              No more surprises!
            </p>
          </div>
        </div>

        <div>
          <div className="h_1">
            <h3>Pay off<br />debt</h3>
          </div>

          <div className="img2">
            <img src={payDebt} alt="Pay off debt" />
          </div>

          <div className="p1">
            <p>
              Track your debt payoff progress while still setting aside money for other things.
            </p>
          </div>
        </div>
      </div>

      <div className="h1_div">
        <h1>Start your Goodbudget</h1>
      </div>

      <div style={{ textAlign: "center" }}>
        <a>
          <button className="btn" onClick={()=>changePage("Sign-up")}>Sign up</button>
        </a>
      </div>

      {/* Budgeting that works */}
      <div className="div_4">
        <div>
          <img style={{ cursor: "pointer" }} src={budgeting} alt="Budgeting" />
        </div>

        <div>
          <h3 className="h_3">Budgeting that actually works</h3>

          <p className="p_2">
            Goodbudget is budgeting software based on the envelope method. You make envelopes for all your budgeting categories – rent, groceries, eating out, date night, etc. After that, you set aside money up front in each envelope to spend based on categories and not your account balance.
            <br /><br />
            <i>It’s a way to plan your spending instead of just tracking your spending.</i>
          </p>
        </div>

        <div>
          <h3 className="h_4">
            I think this may be the answer to years of budgeting struggles. Thanks!
            <br />
            <span className="span_2">KATHY</span>
          </h3>
        </div>
      </div>

      {/* Sync and share */}
      <div className="div_5">
        <div>
          <img style={{ width: "168px" }} src={syncCouple} alt="Sync and share" />
        </div>

        <div>
          <h3 className="h_3">Sync & share household budgets</h3>

          <p className="p_2">
            “Wait, what? You spent how much on what? Why didn’t you tell me?”
            <br /><br />
            Sound familiar? Goodbudget keeps you on the same page by syncing your household budget across all your iPhones and Androids. When you deduct money from an envelope, the person you’re sharing with knows what’s spent, where, and when. Every time.
            <br /><br />
            Bye bye miscommunication.
          </p>
        </div>

        <div>
          <h3 className="h_4">
            We've saved money, been on time for all of our bills, and haven't argued over if we can afford something or not.
            <br />
            <span className="span_2">STEVEN</span>
          </h3>
        </div>
      </div>

      {/* Save for big expenses */}
      <div className="div_6">
        <div>
          <img style={{ cursor: "pointer" }} src={saveExpenses} alt="Save for big expenses" />
        </div>

        <div>
          <h3 className="h_3">Save for big expenses</h3>

          <p className="p_2">
            Making payments on cars, that real vacation you’ve always wanted, and other large purchases drain your bank account faster than you can say “swipe.” Having the money to save and actually saving are two very different things. With Goodbudget, you can plan ahead and save for big expenses months in advance.
            <br /><br />
            Paying cash never felt so good.
          </p>
        </div>

        <div>
          <h3 className="h_4">
            After months of saving, my vacation envelope covered the cost of my whole trip to New York!!
            <br />
            <span className="span_2">BECKY</span>
          </h3>
        </div>
      </div>

      {/* Pay off debt */}
      <div className="div_5">
        <div>
          <img style={{ width: "168px", cursor: "pointer" }} src={payDebt} alt="Pay off debt" />
        </div>

        <div>
          <h3 className="h_3">Pay off debt</h3>

          <p className="p_2">
            Ready to tackle that debt you’ve been carrying around for a while? Pay off debt with a budget that works! Use Debt Accounts on the web to track your payoff progress and see when you’ll be debt-free — all while setting aside what you need for everything else.
            <br /><br />
            Say goodbye to debt.
          </p>
        </div>

        <div>
          <h3 className="h_4">
            I paid off $10,000 in 10 months. Now that I'm totally debt free, I save for things that I WANT to spend money on.
            <br />
            <span className="span_2">JAMES</span>
          </h3>
        </div>
      </div>

      {/* Get started */}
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
          <li className="li-2"><i className="fa-brands fa-apple"></i></li>
          <li className="li-3"><i className="fa-brands fa-android"></i></li>
        </ul>
      </div>

      <div style={{ textAlign: "right", paddingRight: "200px" }}>
        <img src={couple} alt="Budgeting together" />
      </div>

      {/* Footer */}
      <div style={{ backgroundColor: "#23a455" }}>
        <div className="footer-div">

          <div style={{ width: "302px" }}>
            <div>
              <h2>
                <img src={logo} style={{ width: "180px" }} alt="Goodbudget" />
              </h2>
            </div>

            <div className="column-span">
              <span>Budget well. Live life. Do good.</span>
            </div>

            <div style={{ marginTop: "20px" }}>
              <p className="col-para">
                A home budget app based on the envelope budget system. Available on the Web,
                Android, and iPhone. Replace your family budget planner, worksheet or spreadsheet
                with software that syncs.
              </p>
            </div>

            <div className="social-icons">
              <a href="#" aria-label="Facebook">
                <svg viewBox="0 0 24 24"><path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8z" /></svg>
              </a>

              <a href="#" aria-label="Twitter">
                <svg viewBox="0 0 24 24"><path d="M22 5.9a8 8 0 0 1-2.4.7 4.2 4.2 0 0 0 1.8-2.3 8.4 8.4 0 0 1-2.7 1 4.2 4.2 0 0 0-7.2 3.8 12 12 0 0 1-8.7-4.4 4.2 4.2 0 0 0 1.3 5.6 4.1 4.1 0 0 1-1.9-.5v.1a4.2 4.2 0 0 0 3.4 4.1 4.2 4.2 0 0 1-1.9.1 4.2 4.2 0 0 0 3.9 2.9A8.4 8.4 0 0 1 1.4 19a11.9 11.9 0 0 0 6.4 1.9c7.7 0 11.9-6.4 11.9-11.9v-.5A8.5 8.5 0 0 0 22 5.9z" /></svg>
              </a>

              <a href="mailto:your@email.com" aria-label="Email">
                <svg viewBox="0 0 24 24"><path d="M3 5h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm9 8L3 7v10h18V7z" /></svg>
              </a>

              <a href="#" aria-label="Instagram">
                <svg viewBox="0 0 24 24"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.5-3.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z" /></svg>
              </a>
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
              <img style={{ width: "150px" }} src={googlePlay} alt="Google Play" />
            </div>
          </div>

        </div>

        <div className="footer-div2W">
          <p className="footer-para">
            © 2009–present{" "}
            <a>Dayspring Partners</a> | <a>Terms</a> | <a>Privacy</a> | <a>Press Resources</a>
            <br />
            Android, Google Play, and the Google Play logo are trademarks of Google LLC. | Apple,
            Apple logo, iPad, iPhone, iPod touch, iTunes, and Podcast Logo are trademarks of Apple
            Inc., registered in the U.S. and other countries. App Store is a service mark of Apple
            Inc. | EEBA, the Easy Envelope Budget Aid, the EEBA mascot, “You can keep a budget,
            EEBA can help,” Goodbudget, the Goodbudget mascot, the Goodbudget envelope, and
            “Budget well. Live life. Do good.” are trademarks of Dayspring Technologies, Inc. SPC,
            a <a>San Francisco custom web app development company.</a>
          </p>
        </div>
      </div>
      </div>
    </>
  );
}

export default WhatYouGet;