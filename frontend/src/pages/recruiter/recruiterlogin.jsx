import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../components/api"
import "../../App.css";

function RecruiterLogin() {
  const [logindata, setLogindata] = useState({
    email: "",
    password: ""
  })
  const navigate = useNavigate();

  function handlechange(e){
    setLogindata({
      ...logindata,
      [e.target.name]:e.target.value
    })
  }

  const formsubmit = async(e) => {
    e.preventDefault();
    try{
      const response=await API.post("/api/users/login",logindata)
      console.log(response.data)
      if(response.data.success===true){
        localStorage.setItem("token", response.data.token)
        alert("Login successful");
        navigate("/recruiterlayout/dashboard",{state:response.data.user})
      }
    }
    catch(error){
      console.log(error.response?.data);
    }
}

  return (
    <>
      <form className="login" onSubmit={formsubmit}>
        <h2>Recruiter Login</h2>
        <input type="email" placeholder="Enter your email" required name="email" onChange={handlechange} />
        <input type="password" placeholder="Enter your password" required name="password" onChange={handlechange} />
        <button type="submit">Login</button>
      </form>
    </>
  );
}

export default RecruiterLogin