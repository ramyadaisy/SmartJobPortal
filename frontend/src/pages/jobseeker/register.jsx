import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { registerschema } from "../../components/FormSchema/registerschema";
import { useNavigate, Link } from "react-router-dom";

function Register() {

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(registerschema)
  });

  function onSubmit1(data) {

    console.log("Registration data");
    console.log({
      name: data.name,
      email: data.email,
      age: data.age
    });

    alert("Registration successful");

    navigate("/login", {
      state: data
    });
  }

  return (
    <div className="login-page">

      <div className="login-card">

        <h2>Smart Job Portal</h2>
        <h3>Job Seeker Register</h3>

        <form onSubmit={handleSubmit(onSubmit1)}>

          <input
            type="text"
            placeholder="Enter your name"
            autoComplete="name"
            {...register("name")}
          />
          <p className="error">{errors.name?.message}</p>

          <input
            type="email"
            placeholder="Enter your email"
            autoComplete="username"
            {...register("email")}
          />
          <p className="error">{errors.email?.message}</p>

          <input
            type="password"
            placeholder="Enter your password"
            autoComplete="new-password"
            {...register("password")}
          />
          <p className="error">{errors.password?.message}</p>

          <input
            type="number"
            placeholder="Enter your age"
            {...register("age")}
          />
          <p className="error">{errors.age?.message}</p>

          <button type="submit">Register</button>

        </form>

        <Link to="/login">Login</Link>
        <p><Link to="/recruiterregister">Recruiter Register</Link></p>

      </div>

    </div>
  );
}

export default Register;