import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { registerschema } from "../../components/FormSchema/registerschema";
import { useNavigate } from "react-router-dom";
import API from "../../components/api"
import "../../App.css";

function Register() {

  const navigate = useNavigate();

  const{register, handleSubmit, formState:{errors}} = useForm({
    resolver: zodResolver(registerschema)
  });

  const onSubmit1 = async(data) => {
    try{
      const response = await API.post("/api/users/register", {...data,role: "recruiter"})
      if(response.data.success===true){
        console.log(data.name,data.email,data.age)
        console.log(response.data.message)
        alert("Registration successful");
        navigate("/recruiterlogin")
      }
    }
    catch(error){
      console.log(error.response.data)
       alert(error.response.data.message)
    }
}
  return (
    <>
      <form className="register" onSubmit={handleSubmit(onSubmit1)}>
        <h2>Smart Job Portal</h2>
        <h3>Recruiter Register</h3>
        <input type="text" placeholder="Enter your name" {...register("name")} />
        <p>{errors.name?.message}</p>
        <input type="email" placeholder="Enter your email" {...register("email")} />
        <p>{errors.email?.message}</p>
        <input type="password" placeholder="Enter your password" {...register("password")} />
        <p>{errors.password?.message}</p>
        <input type="number" placeholder="Enter your age" {...register("age")} />
        <p>{errors.age?.message}</p>
        <button type="submit">Register</button>
      </form>
    </>
  );
}
export default Register;
