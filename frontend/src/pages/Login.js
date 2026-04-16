import { useState } from "react";
import axios from "axios";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();

    const { data } = await axios.post("http://localhost:5000/api/auth/login", {
      email,
      password,
    });

    localStorage.setItem("userInfo", JSON.stringify(data));
    window.location.href = "/dashboard";
  };

  return (
    <div className="flex items-center justify-center h-screen bg-white">
      <form
        onSubmit={submitHandler}
        className="bg-white p-8 shadow-lg rounded w-96"
      >
        <h2 className="text-2xl font-bold text-primary mb-6">Login</h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-4 p-2 border rounded"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-4 p-2 border rounded"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="w-full bg-primary text-white p-2 rounded">
          Login
        </button>

        <p className="mt-4 text-sm">
          No account?{" "}
          <a href="/register" className="text-primary">
            Register
          </a>
        </p>
      </form>
    </div>
  );
}

export default Login;
