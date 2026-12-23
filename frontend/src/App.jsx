import "./App.css";
import { useEffect, useState } from "react";
import Chatbot from "./Chatbot";
import Login from "./login.jsx";
import Signup from "./signup.jsx";
import Dashboard from "./dashboard.jsx";

import Welcome from "./Welcome.jsx";
import HowItWorks from "./How-its-works.jsx";
import WhatYouGet from "./What-you-get.jsx";
import TheGoodbudgetWay from "./The-Goodbudget-Way.jsx";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [checking, setChecking] = useState(true);

  const [page, setPage] = useState("welcome");

 useEffect(() => {
  fetch("/check-session")
    .then((response) => response.json())
    .then((result) => {
      setIsLoggedIn(result.logged_in);
      setChecking(false);
    })
    .catch((error) => {
      console.log(error);
      setChecking(false);
    });
}, []);

  function changePage(newPage) {
   
    setPage(newPage);
  }

  if (checking) {
    return <h2></h2>;
  }
 if (isLoggedIn) {
    return (
    <Dashboard
  page={page}
  changePage={changePage}
  onLogout={() => {
    setIsLoggedIn(false);
    changePage("login");
  }}
/>
    );
  }



  if (page === "how-it-works") {
    return <HowItWorks changePage={changePage}/>;
  }

  if (page === "welcome") {
    return <Welcome changePage={changePage} />;
  }

  if (page === "What-You-Get") {
    return <WhatYouGet changePage={changePage}/>;
  }

  if (page === "goodbudget-way") {
    return <TheGoodbudgetWay changePage={changePage}/>;
}

  if (page === "pricing") {
    return <Signup changePage={changePage}/>;
  }

 if (page === "chatbot") {
  return <Chatbot changePage={changePage}/>;
}
 
  if (page === "Log-In") {
    return    <Login
      heading="Log In"
       onLogin={() => {
    setIsLoggedIn(true);
  }}
      changePage={changePage}
    />;
  }

  if (page === "Sign-up") {
    return <Signup changePage={changePage}/>;
  }

  // if (page === "Sign-up") {
  //   return <Signup   changePage={changePage}/>;
  // }
 return (
    <Login
      heading="Log In"
        onLogin={() => {
    console.log("isLoggedIn set to true");
    setIsLoggedIn(true);
  }}
      onSignup={() => changePage("signup")}
      changePage={changePage}
      
    />
  );
}

export default App;