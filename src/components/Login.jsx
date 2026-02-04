import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (!savedUser) {
      alert("No user found. Please signup first.");
      return;
    }
    if (savedUser.email === email && savedUser.password === password) {
      navigate("/settings");
    } else {
      alert("Invalid credentials.");
    }
  };

  const isDisabled = !email || !password;

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="w-[375px] min-h-screen bg-white px-6 py-10">
        <h2 className="text-2xl font-bold text-gray-900">
          Sign in to your
          <br /> PopX account
        </h2>
        <p className="text-gray-600 mt-2">
          Lorem ipsum dolor sit amet,
          <br /> consectetur adipiscing elit,
        </p>

        <div className="mt-6 relative">
          <label className="absolute -top-2 left-3 px-1 text-sm font-semibold text-violet-700 bg-white">
            Email address
          </label>

          <input
            type="email"
            placeholder="Enter email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
        </div>

        <div className="mt-6 relative">
          <label className="absolute -top-2 left-3 px-1 text-sm font-semibold text-violet-700 bg-white">
            Password
          </label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 p-3 border rounded w-full"
          />
        </div>

        <button
          onClick={handleLogin}
          disabled={isDisabled}
          className={`w-full mt-6 font-semibold py-3 rounded-lg
              ${isDisabled
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-violet-600 text-white hover:bg-violet-700"
            } `}
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default Login;
