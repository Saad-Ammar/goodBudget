import { useState, useRef } from "react";
import logo from './assets/GB-logo-wht (1).png'
import "./signup.css";

function Signup({onLogin,changePage}) {
  const [name, setName] = useState("");
  const [ErrorMessegeName, setErrorMessegeName]= useState("");
  const [email, setEmail] = useState("");
    const [ErrorMessegeEmail, setErrorMessegeEmail] = useState("");
const EmailInput= useRef()
  const [password, setPassword] = useState("");
   const [ErrorMessegePassword, setErrorMessegePassword] = useState("");
  const [password2, setPassword2] = useState("");
     const [ErrorMessegePassword2, setErrorMessegePassword2] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);
  const [ErrorMessege, setErrorMessege]= useState("");
const FormInput= useRef()
  function handleSubmit(event) {
    event.preventDefault();
      setErrorMessege("");
    if(name.trim() === "" || email === "" ||password === "" || password2 === ""){
      setErrorMessegeName("Please fill all fields.")
      setErrorMessegeEmail("")
      setErrorMessegePassword2("")
             setErrorMessegePassword("")
  
    }else if(!EmailInput.current.checkValidity()){
          setErrorMessegeEmail("Please enter a valid email")
          setErrorMessegeName("")
          setErrorMessegePassword2("")
             setErrorMessegePassword("")
    }else if(password.length < 8){
         setErrorMessegePassword("Invalid password")
         setErrorMessegeName("")
            setErrorMessegeEmail("")
             setErrorMessegePassword2("")
         
    }else if(!/\d/.test(password)){
         setErrorMessegePassword("Password must contain a number")
         setErrorMessegeName("")
            setErrorMessegeEmail("")
             setErrorMessegePassword2("")
    }else if(password !== password2){
        setErrorMessegePassword2("Passwords do not match")
         setErrorMessegeName("")
            setErrorMessegeEmail("")
            
             setErrorMessegePassword("")
    }
    else{
         setErrorMessegeName("")
            setErrorMessegeEmail("")
             setErrorMessegePassword2("")
             setErrorMessegePassword("")
                const userData = {
  email: email,
  password: password,
  name : name,
  password2: password2
}
    fetch("/signup" ,{
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
  body : JSON.stringify(userData)

    }).then(response => response.json()).then(result => {
           if (result.message === "Signup successful") {
       FormInput.current.reset()
      setName("");
setEmail("");
setPassword("");
setPassword2("");
  }  else {
        setErrorMessege(result.message);
        console.log(result);
    }
    })
    }
  
  }

  return (
    <>
    <div className="signup_div">
      <div id="background">
      <div className="container">
        <div className="div1">
          <header className="head1">
            <div className="head">
              <div className="image">
                <a className="tag">
                  <img src={logo} alt="Goodbudget Logo" />
                </a>
              </div>
            </div>

            <div className="div2">
              <nav>
                <ul>
                  <li><a className="a" onClick={()=> changePage("how-it-works")}>How It Works</a></li>
                  <li><a className="b"  onClick={()=> changePage("What-You-Get")}>What You Get</a></li>
                  <li><a className="c" onClick={()=> changePage("goodbudget-way")}  >The Goodbudget Way</a></li>
                  <li><a className="d"  onClick={()=> changePage("PRICING")}>PRICING</a></li>
                  <li><a className="e" onClick={()=> changePage("Log-In")}>LOG IN</a></li>
                  <li><a className="f">SIGN UP</a></li>
                </ul>
              </nav>
            </div>
          </header>
        </div>
      </div>

      <div id="second-div">
        <div id="second-div2">
          <h1>Sign Up</h1>
          <p>Create your account to get started</p>
        </div>
      </div>
</div>
      <div className="signup-flex">
        <div className="signup-main">

          <div className="signup-heading">
            <h3>Sign Up</h3>
          </div>

          <div className="signup-form">
           <form onSubmit={handleSubmit} noValidate ref={FormInput}>
<p id="paragraph1">{ErrorMessegeName} </p>
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                
              />

              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                value={email}
                ref={EmailInput}
                onChange={(event) => setEmail(event.target.value)}
               
              />
<p id="paragraph2">{ErrorMessegeEmail}</p>
              <label htmlFor="password">Password</label>
              <div className="signup-password">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
               
                />
                <i
                  className="fa-solid fa-eye"
                  onClick={() => setShowPassword(!showPassword)}
                ></i>
<p id="paragraph3">{ErrorMessegePassword}</p>
              </div>

              <label htmlFor="password2">Confirm Password</label>
              <div className="signup-password">
                <input
                  type={showPassword2 ? "text" : "password"}
                  id="password2"
                  value={password2}
                  onChange={(event) => setPassword2(event.target.value)}
              
                />
                <i
                  className="fa-solid fa-eye"
                  onClick={() => setShowPassword2(!showPassword2)}
                ></i>
<p id="paragraph4">{ErrorMessegePassword2}</p>                
            </div>
<p id="backend_error">{ErrorMessege}</p>
            <button type="submit">Create Account</button>

            </form>
          </div>
        </div>

        <div className="signup-info">
          <h2>Join Goodbudget!</h2>

          <p>
            Take control of your money with ease.
            Sign up today and start planning your budget,
            tracking your expenses, and reaching your financial goals.
          </p>

          <p>📊 Track your spending</p>
          <p>🐷 Reach your goals</p>
          <p>🛡️ Keep your budget on track</p>
        </div>
      </div>
      </div>
    </>
  );
}

export default Signup;