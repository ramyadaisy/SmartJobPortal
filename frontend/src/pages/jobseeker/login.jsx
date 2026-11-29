
import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";

function Login() {

  const location = useLocation();
  const navigate = useNavigate();

  const [logindata, setLogindata] = useState({
    username: "",
    password: ""
  });

  function handlechange(e) {
    setLogindata({
      ...logindata,
      [e.target.name]: e.target.value
    });
  }

  const formsubmit = (e) => {
    e.preventDefault();

    const registerdata = location.state;



    if (
      registerdata &&
      logindata.username === registerdata.name &&
      logindata.password === registerdata.password
    ) {
      navigate("/dashboard", {
        state: { username: logindata.username }
      });
    } else {
      console.log("Invalid credentials.");
    }
  };

  return (
    <div className="login-page">

      <div className="login-card">

        <h2>Smart Job Portal</h2>
        <h3>Job Seeker Login</h3>

        <form onSubmit={formsubmit}>

          <input
            type="text"
            placeholder="Enter your username"
            required
            name="username"
            onChange={handlechange}
          />

          <input
            type="password"
            placeholder="Enter your password"
            required
            name="password"
            onChange={handlechange}
          />

          <button type="submit">Login</button>

        </form>
        <p>New User? <Link to="/">Register</Link></p>
        <p><Link to="/recruiterlogin">Recruiter Login</Link></p>

      </div>

    </div>
  );
}

export default Login;
