import { useEffect, useState } from "react";
import API from "../components/api";

function Dashboard() {
    const[userdata,setUserdata]=useState([])
    useEffect(()=>{
        const getdata=async()=>
        {
            try{
                const token = localStorage.getItem("token");
                const response=await API.get("/api/users/getusers",{
                    headers:{
                        Authorization: `Bearer ${token}`
                    }
                })
                if(response.data.success===true)
                    {
                        setUserdata(response.data.data)
                    }
                    else
                    {
                        console.log("FAILED TO FETCH")
                    }
                                   
            }
            catch(error)
            {
                console.log(error)
            }
    }
    getdata()
},[])

    return (  
        <>
            <h1>Welcome to the Dashboard</h1>
            <table> 
                <thead>
                    <th>S.no</th>
                    <th>Customer Name</th>
                    <th>Email</th>
                    <th>Mobile Number</th>
                </thead>
                <tbody>
                    {
                        userdata.map((user,index)=>
                        (
                            <tr key={user._id}>
                                <td>{index + 1}</td>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.mobile}</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </>
    )
}
export default Dashboard;