import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "User",
  });

  const submit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    users.push(form);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration Success");
    navigate("/login");
  };

  return (
    <div className="container">
      <h2>Register</h2>

      <form onSubmit={submit}>
        <input placeholder="Name" required
          onChange={(e)=>setForm({...form,name:e.target.value})} />

        <input placeholder="Email" required
          onChange={(e)=>setForm({...form,email:e.target.value})} />

        <input type="password" placeholder="Password" required
          onChange={(e)=>setForm({...form,password:e.target.value})} />

        <select onChange={(e)=>setForm({...form,role:e.target.value})}>
          <option>User</option>
          <option>Admin</option>
        </select>

        <button>Register</button>
      </form>
    </div>
  );
}

export default Register;