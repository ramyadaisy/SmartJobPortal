import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { registerschema } from "../../components/FormSchema/registerschema";
import { useNavigate, Link } from "react-router-dom";
import API from "../../components/api";

function Register() {

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(registerschema)
  });

  const onSubmit1 = async (data) => {
    try {
        const response = await API.post("/api/users/register", data);

        if (response.data.success === true) {
            alert("Registration successful");
            navigate("/recruiterlogin", { state: data });
        }
    } catch (error) {
        alert(error.response?.data?.message || "Registration failed");
    }
}

  return (
    <div className="login-page">

      <div className="login-card">

        <h2>Smart Job Portal</h2>
        <h3>Recruiter Register</h3>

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

        <Link to="/recruiterlogin">Login</Link>
        <p><Link to="/">Job Seeker Register</Link></p>

      </div>

    </div>
  );
}

export default Register;