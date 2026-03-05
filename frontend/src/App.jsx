import {useState} from "react"
import Login from "./components/login"
import Register from "./components/register"
import Dashboard from "./components/Dashboard"

function App(){

  const[page,setPage]=useState("login")

  if(page==="login") return <Login setPage={setPage}/>
  if(page==="register") return <Register setPage={setPage}/>
  if(page==="dashboard") return <Dashboard/>

}

export default App