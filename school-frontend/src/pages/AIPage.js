import { useState } from "react";
import API from "../api/api";

export default function AIPage() {
  const [msg,setMsg]=useState("")
  const [res,setRes]=useState("")

  const send=async()=>{
    const r=await API.post("/ai/chat",{message:msg})
    setRes(r.data.reply)
  }

  return (
    <div>
      <h2>IA</h2>
      <input onChange={e=>setMsg(e.target.value)}/>
      <button onClick={send}>Send</button>
      <p>{res}</p>
    </div>
  )
}