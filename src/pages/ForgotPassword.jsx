import { useState } from "react";

const ForgotPassword = () => {

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      setMessage("Please enter email");
      return;
    }

    setMessage("OTP Sent Successfully");
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">

      <form
        onSubmit={handleSubmit}
        className="bg-gray-900 p-8 rounded-2xl w-full max-w-md"
      >

        <h1 className="text-white text-3xl font-bold mb-6 text-center">
          Forgot Password
        </h1>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 rounded-lg bg-gray-800 text-white mb-4 outline-none"
        />

        <button
          type="submit"
          className="w-full bg-purple-600 p-3 rounded-lg text-white hover:bg-purple-700 transition"
        >
          Send OTP
        </button>

        {message && (
          <p className="text-green-400 mt-4 text-center">
            {message}
          </p>
        )}

      </form>

    </div>
  );
};

export default ForgotPassword;