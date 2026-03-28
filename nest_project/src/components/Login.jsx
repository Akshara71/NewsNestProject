import React, { useState } from "react";

const Login = ({ onLogin }) => {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [locality, setLocality] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (isLoginMode) {
      // LOGIN
      const existingUser = users.find(
        (u) => u.email === email && u.password === password
      );

      if (!existingUser) {
        alert("Invalid email or password ❌");
        return;
      }

      onLogin(existingUser);
    } else {
      // SIGNUP
      const userExists = users.find((u) => u.email === email);

      if (userExists) {
        alert("User already exists ❌");
        return;
      }

      const newUser = {
        name,
        email,
        password,
        locality,
      };

      localStorage.setItem("users", JSON.stringify([...users, newUser]));

      onLogin(newUser);
    }
  };

  return (
    <div className="w-[430px] bg-white p-8 rounded-2xl shadow-lg">
      <h2 className="text-3xl font-semibold text-center mb-4">
        {isLoginMode ? "Login" : "Sign Up"}
      </h2>

      <div className="flex mb-6">
        <button onClick={() => setIsLoginMode(true)} className="w-1/2">
          Login
        </button>
        <button onClick={() => setIsLoginMode(false)} className="w-1/2">
          Sign Up
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {!isLoginMode && (
          <>
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 border rounded"
              required
            />

            <input
              type="text"
              placeholder="Locality (e.g. Vijayawada)"
              value={locality}
              onChange={(e) => setLocality(e.target.value)}
              className="w-full p-3 border rounded"
              required
            />
          </>
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 border rounded"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 border rounded"
          required
        />

        <button className="w-full bg-cyan-600 text-white p-3 rounded">
          {isLoginMode ? "Login" : "Sign Up"}
        </button>
      </form>
    </div>
  );
};

export default Login;