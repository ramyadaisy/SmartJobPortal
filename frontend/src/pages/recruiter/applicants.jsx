import { useState, useEffect } from "react";
import API from "../../components/api";

function Applicants() {
    const [userdata,setUserdata] = useState([])

    useEffect(()=>{
        getuserdata()
    },[])

    const getuserdata = async()=>{
        try{
            const token = localStorage.getItem("token")
            const response = await API.get("/api/users/getjobseekers",{
                headers:{
                    Authorization: `Bearer ${token}`
                }
            })
            if(response.data.success===true){
                setUserdata(response.data.data)
            }else{
                console.log(response.data.message)
            }
        }catch(error){
            console.log(error.response?.data)
        }
    }

    return (
        <div>
            <h2>Registered Job Seekers</h2>
            <table border="1">
                <thead>
                    <tr>
                        <th>S.No</th>
                        <th>Name</th>
                    </tr>
                </thead>
                <tbody>
                    {userdata.map((user,index)=>(
                        <tr key={user._id}>
                            <td>{index+1}</td>
                            <td>{user.name}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Applicants;