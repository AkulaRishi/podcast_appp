import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      alert("Please fill all fields");
      return;
    }

    navigate("/home");
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">

      <form
        onSubmit={handleLogin}
        className="bg-gray-900 p-8 rounded-2xl w-full max-w-md"
      >

        <h1 className="text-white text-4xl font-bold mb-6 text-center">
          Podcast Login
        </h1>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full p-3 rounded-lg mb-4 bg-gray-800 text-white outline-none"
        />

        <div className="relative">

          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full p-3 rounded-lg mb-4 bg-gray-800 text-white outline-none"
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-3 text-gray-400"
          >
            {showPassword ? "Hide" : "Show"}
          </button>

        </div>

        <button
          type="submit"
          className="w-full bg-purple-600 hover:bg-purple-700 transition p-3 rounded-lg text-white font-semibold"
        >
          Login
        </button>

        <div className="flex justify-between mt-4 text-sm">

          <Link
            to="/forgot-password"
            className="text-purple-400"
          >
            Forgot Password?
          </Link>

          <Link
            to="/signup"
            className="text-purple-400"
          >
            Signup
          </Link>

        </div>

      </form>

    </div>
  );
};

export default Login;