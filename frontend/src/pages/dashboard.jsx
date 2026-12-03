import { useEffect } from "react"
import { useState } from "react"
import API from "../components/api"

function Dashboard()
{
    const[user,setUser]=useState("")
    useEffect(()=>
    {
        const getUser=async()=>{
            try{
            const token=localStorage.getItem("token")
            const response=await API.get("/api/users/getuserbyid",
                {
                    headers:{Authorization:`Bearer ${token}`}
                })
                if(response.data.success===true)
                {
                    setUser(response.data.data)
                }
            }
        
        catch(err)
        {
            console.error(err)

        }
        }
        getUser()
    },[])
    return (
        <>
        <h1>My Dashboard</h1>
        <h2> Welcome,{user.name}</h2>
        <h2> UserID,{user._id}</h2>
        <h2> Name,{user.name} </h2>
        <h2>Email,{user.email}</h2>
        </>
    )
}
export default Dashboard