import {useState ,useRef } from 'react'
import logo from './assets/GB-logo-wht (1).png'

function Login({heading,onLogin,onSignup,changePage}){
const[showPassword, setShowPassword]= useState(false)
const[showPassword2, setShowPassword2]= useState(false)
const[Password, setPassword]= useState("")
const[Password2, setPassword2]= useState("")
const[email, setEmail]= useState("")
const[errorMessege, seterrorMessege]= useState("")
const[errorEmail, seterrorEmail]= useState("")
const[passwordValidity,setpasswordValidity]= useState("")
const[passwordMatching,setpasswordMatching]= useState("")
const emailInput= useRef()
function handleSubmit(event) {
    event.preventDefault();
        console.log("Login button clicked");
if (email === "" || Password === ""){
        seterrorMessege("Please fill all fields");
         seterrorEmail("")
         setpasswordValidity("")
         setpasswordMatching("")
    } else if(!emailInput.current.checkValidity()){
     seterrorEmail("Please enter a valid email")
     seterrorMessege("");
       setpasswordValidity("")
                setpasswordMatching("")

    }else if(Password.length < 8){
        setpasswordValidity("Invalid password")
        seterrorEmail("")
      seterrorMessege("");
               setpasswordMatching("")

    }
    else if(!/\d/.test(Password)){
        setpasswordValidity("Password must contain a number")
         seterrorEmail("")
      seterrorMessege("");
               setpasswordMatching("")

    }
        
        else {
        seterrorMessege("");
         seterrorEmail("")
         setpasswordValidity("")
         setpasswordMatching("")
         
          const userData = {
  email: email,
  password: Password
}
fetch("/login",{
  method :"POST",
   headers: {
        "Content-Type": "application/json",
      },
  body : JSON.stringify(userData)

}).then(response => response.json()).then((result) => 
  {
      console.log("Backend response:", result);
  if(result.message==="Login successful"){
    console.log("Calling onLogin");
        onLogin()
          setEmail("");
    setPassword("");
    setPassword2("");
  }else{
    seterrorMessege(result.message)
  }
})
    }

}

return(
    <> <div className="Login_div">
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
                     <li><a className="a" onClick={()=> {changePage("how-it-works")}}>How It Works</a></li>
                    <li><a className="b"  onClick={()=> changePage("What-You-Get")}>What You Get</a></li>
                     <li><a className="c" onClick={()=> changePage("goodbudget-way")}  >The Goodbudget Way</a></li>
                        <li><a className="d"  onClick={()=> changePage("pricing")}>PRICING</a></li>
                      <li><a className="e">LOG IN</a></li>
                     <li><a className="f" onClick={()=> changePage("Sign-up")}>SIGN UP</a></li>
                    </ul>
                  </nav>
                </div>
    
              </header>
            </div>
          </div>
    
          <div id="second-div">
            <div id="second-div2">
              <h1>Log In</h1>
              <p>Log in to manage your budget</p>
            </div>
          </div>
    <div className="form_flex_div">
    <div className="main_form_div">
    <div className="h_2">
        <h2>{heading}</h2>
    </div>
    <div className="form1">
            <form id="form_head" method="POST" action="/login" noValidate onSubmit={handleSubmit}>
                <p id="errorMessage">{errorMessege}</p>

                <label id="label1" htmlFor="email">HouseholdUsername / Email</label>
                <input type= "email" id="email"   autoComplete="off" name="email" value={email} ref={emailInput} onChange={(event)=>setEmail(event.target.value)}required />
                <p id="erroremail" >{errorEmail}</p>
                <br/>

                <label id="label2" htmlFor="password">Password</label>

                <div className="password-container">
                    <input type={showPassword ? "text":"password"} id="password" name="password" value={Password} onChange={(event)=>setPassword(event.target.value)}required />
                    <i id="icon" className="fa-solid fa-eye" onClick= {()=>setShowPassword(!showPassword)}></i>
                </div>
   <p id="errorMessage2">{passwordValidity}</p>
                <br/>
             


                <p id="errorMessage3">{passwordMatching}</p>



                <input type="checkbox" id="check" name="remember_me" />
                <label id="label3" htmlFor="check">Stay signed in for 2 weeks</label>

                <button type="submit" onSubmit={handleSubmit}>Log In</button>
                
                <div className='divider'>
                  <span></span>
                  <p>OR</p>
                  <span></span>
                </div>
                  <div  id="sign_up"><a  onClick={()=> changePage("Sign-up")} >Sign Up &gt;</a></div>
            </form>

            <div className="a_tag">
                <a>Have trouble logging in?</a>
            </div>
        </div>
    </div>

    <div className="h_p_container">
        <h2 className="h2_again">Welcome Back!</h2>

        <p className="para_1">
            Hello again. We’re glad you’re here! Living out your budget <br />
            a process, and we’re cheering for you every step of the way. Reach out to us with any stories from your budgeting journey or if you have questions about anything at all. We’d love to hear from you.
            <br />
            – The Goodbudget Team
        </p>
    </div>
</div>
</div>
</>
)
}
export default Login