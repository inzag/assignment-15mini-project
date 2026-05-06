import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");

  const submit=(e)=>{
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const found = users.find(
      (u)=>u.email===email && u.password===password
    );

    if(found){
      localStorage.setItem("currentUser", JSON.stringify(found));

      if(found.role==="Admin"){
        navigate("/admin-panel");
      }else{
        navigate("/user-panel");
      }
    }else{
      alert("Invalid Login");
    }
  };

  return (
    <div className="container">
      <h2>Login</h2>

      <form onSubmit={submit}>
        <input placeholder="Email"
          onChange={(e)=>setEmail(e.target.value)} />

        <input type="password" placeholder="Password"
          onChange={(e)=>setPassword(e.target.value)} />

        <button>Login</button>
      </form>
    </div>
  );
}

export default Login;