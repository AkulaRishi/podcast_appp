import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between sticky top-0 z-50">

      <h1 className="text-2xl font-bold text-purple-400">
        PodcastApp
      </h1>

      <div className="flex gap-6 items-center">

        <Link
          to="/home"
          className="hover:text-purple-400 transition"
        >
          Home
        </Link>

        <Link
          to="/profile"
          className="hover:text-purple-400 transition"
        >
          Profile
        </Link>

        <button className="bg-purple-600 px-4 py-2 rounded-lg hover:bg-purple-700 transition">
          Premium
        </button>

      </div>

    </nav>
  );
};

export default Navbar;