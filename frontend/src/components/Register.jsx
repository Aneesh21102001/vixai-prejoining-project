import {useState} from "react"

function Register({setPage}) {

    const[name,setName]=useState("")
    const[email,setEmail]=useState("")
    const[password,setPassword]=useState("")

    const register=async()=>{
        await fetch("http://127.0.0.1:5000/register",{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify({name,email,password})
        })
        setPage("login")
    }

    return(
        <div className="flex items-center justify-center h-screen bg-gray-900">
            <div className="bg-gray-800 p-8 rounded-xl shadow-lg w-80">
                <h2 className="text-white text-2xl font-bold mb-6 text-center">Register</h2>

                <input
                    className="border p-2 w-full mb-3"
                    placeholder="Name"
                    onChange={(e)=>setName(e.target.value)}
                />
                <input
                    type="email"
                    className="border p-2 w-full mb-3"
                    placeholder="Email"
                    onChange={(e)=>setEmail(e.target.value)}
                />
                <input
                    type="password"
                    className="border p-2 w-full mb-3"
                    placeholder="Password"
                    onChange={(e)=>setPassword(e.target.value)}
                />
                <button
                    className="bg-green-500 text-white px-4 py-2 w-full"
                    onClick={register}
                    >
                    Register
                </button>
                <p
                    className="text-blue-400 text-center mt-3 cursor-pointer"
                    onClick={()=>setPage("login")}
                >
                    Already have an account? Login
                </p>
            </div>
        </div>
    )
}

export default Register