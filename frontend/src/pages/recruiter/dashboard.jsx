import { useState, useEffect } from "react";
import API from "../../components/api";

function Dashboard() {
    const [userData, setUserdata] = useState("");

    useEffect(() => {
        getuserdata();
    }, [])

    const getuserdata = async () => {
        try{
            const token = localStorage.getItem("token")
            const response = await API.get("/api/users/getuserbyid", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            if(response.data.success===true){
                setUserdata(response.data.data)
            }
        }
        catch(error){
            console.log(error.response?.data)
        }
    }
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
            <h2>Recruiter Dashboard</h2>
            <div>{userData.name}</div>
            <button onClick={checkendpoint}>click</button>
        </>
    );
}

export default Dashboard;