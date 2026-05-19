import { useState } from "react";

const OtpVerification = () => {

  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");

  const handleVerify = (e) => {
    e.preventDefault();

    if (otp.length !== 4) {
      setMessage("Enter valid 4 digit OTP");
      return;
    }

    setMessage("OTP Verified Successfully");
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">

      <form
        onSubmit={handleVerify}
        className="bg-gray-900 p-8 rounded-2xl w-full max-w-md"
      >

        <h1 className="text-white text-3xl font-bold mb-6 text-center">
          OTP Verification
        </h1>

        <input
          type="text"
          maxLength={4}
          placeholder="Enter 4 digit OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          className="w-full p-3 rounded-lg bg-gray-800 text-white mb-4 outline-none text-center tracking-[10px] text-2xl"
        />

        <button
          type="submit"
          className="w-full bg-purple-600 p-3 rounded-lg text-white hover:bg-purple-700 transition"
        >
          Verify OTP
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

export default OtpVerification;