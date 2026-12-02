import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../../components/api";

function Dashboard() {
    const location = useLocation();
    const navigate = useNavigate();
    const [userData, setUserdata] = useState("");

    useEffect(() => {
        setUserdata(location.state || "");
    }, [])

    const checkendpoint = async () => {
        const token = localStorage.getItem("token")
        const response = await API.get("/api/get", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        console.log(response.data)
    }

    return (
        <>
            <h2>Job Seeker Dashboard</h2>

            <div>{userData.name}</div>

            <button onClick={checkendpoint}>click</button>
        </>
    );
}

export default Dashboard;