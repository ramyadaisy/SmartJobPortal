import { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import API from "../../components/api";

function Dashboard() {

    const location = useLocation();

    const [userData, setUserdata] = useState("");

    useEffect(() => {
        setUserdata(location.state || "");
    }, [])

    const checkendpoint = async () => {
        const response = await API.get("/api/get");
        console.log(response.data);
    }

    return (
        <>
          <h2>Job Seeker Dashboard</h2>

          <div>{userData.username}</div>

          <button onClick={checkendpoint}>click</button>

          <div><Link to="/jobs">Browse Jobs</Link></div>

          <div><Link to="/applications">Applications</Link></div>

          <Link to="/login">Logout</Link>
        </>
    );
}

export default Dashboard;