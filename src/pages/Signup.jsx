import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

const Login = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = () => {
    navigate('/home');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-8 rounded-xl shadow-md w-full max-w-md"
      >
        <h1 className="text-3xl font-bold mb-6 text-center">Login</h1>

        <input
          {...register('email')}
          placeholder="Email"
          className="w-full border p-3 rounded mb-2"
        />

        {errors.email && (
          <p className="text-red-500 text-sm">Invalid Email</p>
        )}

        <input
          type="password"
          {...register('password')}
          placeholder="Password"
          className="w-full border p-3 rounded mt-4 mb-2"
        />

        {errors.password && (
          <p className="text-red-500 text-sm">Minimum 6 characters</p>
        )}

        <button className="w-full bg-black text-white p-3 rounded mt-6">
          Login
        </button>

        <p className="mt-4 text-center">
          No account? <Link to="/signup">Signup</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;