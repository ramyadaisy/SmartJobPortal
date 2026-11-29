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

    console.log("Login data");
    console.log({
      username: logindata.username
    });

    console.log("Register data");
    console.log({
      name: registerdata?.name,
      email: registerdata?.email,
      age: registerdata?.age
    });

    if (
      registerdata &&
      logindata.username === registerdata.name &&
      logindata.password === registerdata.password
    ) {
      console.log("if success");

      navigate("/recruiterlayout/dashboard", {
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
        <h3>Recruiter Login</h3>

        <form onSubmit={formsubmit}>

          <input
            type="text"
            placeholder="Enter your username"
            autoComplete="username"
            required
            name="username"
            onChange={handlechange}
          />

          <input
            type="password"
            placeholder="Enter your password"
            autoComplete="current-password"
            required
            name="password"
            onChange={handlechange}
          />

          <button type="submit">Login</button>

        </form>

        <p><Link to="/recruiterregister">Register</Link></p>
        <p><Link to="/login">Job Seeker Login</Link></p>

      </div>

    </div>
  );
}

export default Login;