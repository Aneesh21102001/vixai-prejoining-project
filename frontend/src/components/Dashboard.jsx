import {useEffect,useState} from "react"

function Dashboard() {
    const [users,setUsers]=useState([])
    const [msg,setMsg]=useState("")
    const [reply,setReply]=useState("")

    useEffect(()=> {
        fetch("http://127.0.0.1:5000/users")
        .then(res=>res.json())
        .then(data=>setUsers(data))
    },[])

    const chatbot = () => {
        if(msg.toLowerCase().includes("hello"))
            setReply("Hello! How can I help you?")
        else if(msg.toLowerCase().includes("register"))
            setReply("You can register using the registration page.")
        else if(msg.toLowerCase().includes("users"))
            setReply("The dashboard shows all registered users.")
        else
            setReply("I am a demo AI chatbot.")
    }
    return (
        <div className="min-h-screen bg-gray-900 text-white flex justify-center">
            <div className="w-full max-w-5xl p-10">
                <div className="flex justify-end mb-6">
                    <button className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded">
                        Logout
                    </button>
                </div>

                <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

                {/* Users Table */}
                
                <div className="bg-gray-800 p-6 rounded-lg mb-10">
                    <h2 className="text-xl mb-4">Registered Users</h2>
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-gray-600 text-gray-300">
                                <th className="p-3">Name</th>
                                <th className="p-3">Email</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((u,i)=>(
                                <tr key={i} className="border-b border-gray-700 hover:bg-gray-700">
                                    <td className="p-3">{u.name}</td>
                                    <td className="p-3">{u.email}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Chatbot */}
                <div className="bg-gray-800 p-6 rounded-lg">
                    <h2 className="text-xl mb-4">AI Chatbot</h2>
                    <div className="flex gap-2">

                        <input
                            className="flex-1 border text-white p-2 rounded"
                            placeholder="Ask something..."
                            onChange={(e)=>setMsg(e.target.value)}
                        />

                        <button
                            className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded"
                            onClick={chatbot}
                        >
                            Send
                        </button>

                    </div>

                    <p className="mt-4 text-green-400">{reply}</p>

                    </div>
                </div>
            </div>
    )
}

export default Dashboard