import "./The-Goodbudget-Way.css";
import logo from "./assets/The-GoodBudget-Way.png/GB-logo-wht.png";

function TheGoodbudgetWay({changePage}) {
  return (
    <>
      {/* Header */}
        <div className="goodbudget-way-page">
      <div className="container">
        <div className="div1">
          <header className="head1">
            <div className="head">
              <h1 className="heading">
                <div className="image">
                  <a className="tag">
                    <img src={logo} alt="Goodbudget Logo" />
                  </a>
                </div>
              </h1>
            </div>

            <div className="div2">
              <nav>
                <ul>
                  <li><a className="a" onClick={()=> changePage("how-it-works")}>How It Works</a></li>
                  <li><a className="b"  onClick={()=> changePage("What-You-Get")}>What You Get</a></li>
                  <li><a className="c">The Goodbudget Way</a></li>
                  <li><a className="d"  onClick={()=> changePage("pricing")}>PRICING</a></li>
                  <li><a className="e" onClick={()=> changePage("Log-In")}>LOG IN</a></li>
                  <li><a className="f" onClick={()=> changePage("Sign-up")}>SIGN UP</a></li>
                </ul>
              </nav>
            </div>
          </header>
        </div>
      </div>

      {/* Hero Section */}
      <section className="gb-hero">
        <h1>The Goodbudget Way</h1>
        <p>
          Make your money work for the life you want to live.
        </p>
<button onClick={() => changePage("Sign-up")}>
  Get Started
</button>
      </section>

      {/* Introduction */}
      <section className="gb-intro">
        <h2>Give Every Dollar a Purpose</h2>
        <p>
          Goodbudget helps you plan your spending, save for your goals,
          and stay connected with the people who matter.
        </p>
      </section>

      {/* Three Sections */}
      <section className="gb-cards">
        <div className="gb-card">
          <h2>Budget With a Why</h2>
          <p>
            Think about what matters most to you and give your money
            a meaningful purpose.
          </p>
        </div>

        <div className="gb-card">
          <h2>Live Your Budget</h2>
          <p>
            Keep track of your spending and make thoughtful decisions
            with your envelopes.
          </p>
        </div>

        <div className="gb-card">
          <h2>Talk With People You Trust</h2>
          <p>
            Share your budget with family and work together toward
            your financial goals.
          </p>
        </div>
      </section>

      {/* Bottom Section */}
      <section className="gb-bottom">
        <h2>Start Your Budgeting Journey</h2>
        <p>
          Take control of your money one envelope at a time.
        </p>
      <button onClick={() => changePage("signup")}>
  Sign Up Today
</button>
      </section>

      {/* Footer */}
      <footer className="gb-footer">
  <img src={logo} alt="Goodbudget Logo" />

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
</footer>
</div>
    </>
  );
}

export default TheGoodbudgetWay;