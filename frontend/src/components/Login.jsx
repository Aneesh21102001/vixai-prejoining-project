import { useState } from "react";

function Login({setPage}) {

    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")
    
    const login=async()=>{
        const res=await fetch("http://127.0.0.1:5000/login",{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify({email,password})
        })
        const data=await res.json()
        if(data.success){
            setPage("dashboard")
        }
        else{
            alert("Invalid email or password")
        }
    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-900">
            <div className="bg-gray-800 p-8 rounded-xl shadow-lg w-80">
                <h2 className="text-white text-2xl font-bold mb-6 text-center">
                    Login
                </h2>
                <input
                    type="email"
                    className="border p-2 w-full mb-4 rounded"
                    placeholder="Email"
                    onChange={(e)=>setEmail(e.target.value)}
                />
                <input
                    type="password"
                    className="border p-2 w-full mb-4 rounded"
                    placeholder="Password"
                    onChange={(e)=>setPassword(e.target.value)}
                />
                <button
                    className="bg-blue-500 hover:bg-blue-600 text-white w-full py-2 rounded mb-3"
                    onClick={login}
                >
                    Login
                </button>
                <button
                    className="bg-gray-600 hover:bg-gray-700 text-white w-full py-2 rounded"
                    onClick={()=>setPage("register")}
                >
                    Register
                </button>
            </div>
        </div>
    )
}

export default Login