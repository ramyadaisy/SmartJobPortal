import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../components/api";
import { jwtDecode } from "jwt-decode";
import "../../App.css";

function Login() {
    const [logindata, setLogindata] = useState({
        email:"",
        password:""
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
            const response = await API.post("/api/users/login",logindata)

            if(response.data.success===true){
                const decode = jwtDecode(response.data.token)

                if(decode.role==="jobseeker"){
                    localStorage.setItem("token",response.data.token)
                    alert("login successful")
                    navigate("/jobseekerlayout/dashboard")
                }else{
                    alert("Invalid role")
                }
            }
        }catch(error){
            console.log(error.response?.data)
        }
    }

    return (
        <>
            <form className="login" onSubmit={formsubmit}>
                <h2>Job Seeker Login</h2>
                <input type="email" placeholder="Enter your email" required name="email" onChange={handlechange}/>
                <input type="password" placeholder="Enter your password" required name="password" onChange={handlechange}/>
                <button type="submit">Login</button>
            </form>
        </>
    );
}

export default Login;