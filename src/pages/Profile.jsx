import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Profile = () => {

  return (
    <div className="min-h-screen bg-black text-white">

      {/* NAVBAR */}
      <Navbar />

      <div className="p-6 max-w-6xl mx-auto">

        {/* PROFILE CARD */}
        <div className="bg-gradient-to-r from-purple-700 to-pink-600 rounded-3xl p-10 flex flex-col md:flex-row items-center gap-8">

          {/* PROFILE IMAGE */}
          <img
            src="https://i.pravatar.cc/200"
            alt="Profile"
            className="w-40 h-40 rounded-full border-4 border-white object-cover"
          />

          {/* PROFILE DETAILS */}
          <div>

            <h1 className="text-5xl font-bold">
              Rishi Akula
            </h1>

            <p className="text-xl mt-3 text-gray-200">
              Frontend Developer & Podcast Enthusiast
            </p>

            <button className="mt-6 bg-black px-6 py-3 rounded-xl hover:bg-gray-900 transition">
              Edit Profile
            </button>

          </div>

        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

          <div className="bg-gray-900 p-6 rounded-2xl hover:scale-105 transition">

            <h2 className="text-4xl font-bold text-purple-400">
              12
            </h2>

            <p className="text-gray-400 mt-2">
              Podcasts Played
            </p>

          </div>

          <div className="bg-gray-900 p-6 rounded-2xl hover:scale-105 transition">

            <h2 className="text-4xl font-bold text-pink-400">
              5
            </h2>

            <p className="text-gray-400 mt-2">
              Saved Podcasts
            </p>

          </div>

          <div className="bg-gray-900 p-6 rounded-2xl hover:scale-105 transition">

            <h2 className="text-4xl font-bold text-green-400">
              Premium
            </h2>

            <p className="text-gray-400 mt-2">
              Subscription Plan
            </p>

          </div>

        </div>

        {/* RECENT ACTIVITY */}
        <div className="mt-12">

          <h2 className="text-3xl font-bold mb-6">
            Recent Activity
          </h2>

          <div className="space-y-4">

            <div className="bg-gray-900 p-5 rounded-2xl hover:bg-gray-800 transition">

              <h3 className="text-xl font-semibold">
                🎧 Played Tech Talks Episode 12
              </h3>

              <p className="text-gray-400 mt-2">
                2 hours ago
              </p>

            </div>

            <div className="bg-gray-900 p-5 rounded-2xl hover:bg-gray-800 transition">

              <h3 className="text-xl font-semibold">
                ❤️ Saved Startup Stories
              </h3>

              <p className="text-gray-400 mt-2">
                Yesterday
              </p>

            </div>

            <div className="bg-gray-900 p-5 rounded-2xl hover:bg-gray-800 transition">

              <h3 className="text-xl font-semibold">
                ⭐ Rated Motivation Daily
              </h3>

              <p className="text-gray-400 mt-2">
                3 days ago
              </p>

            </div>

          </div>

        </div>

        {/* ACCOUNT SETTINGS */}
        <div className="mt-12">

          <h2 className="text-3xl font-bold mb-6">
            Account Settings
          </h2>

          <div className="bg-gray-900 rounded-2xl p-6 space-y-4">

            <button className="w-full bg-gray-800 p-4 rounded-xl text-left hover:bg-gray-700 transition">
              Change Password
            </button>

            <button className="w-full bg-gray-800 p-4 rounded-xl text-left hover:bg-gray-700 transition">
              Manage Subscription
            </button>

            <button className="w-full bg-gray-800 p-4 rounded-xl text-left hover:bg-gray-700 transition">
              Notification Settings
            </button>

            <button className="w-full bg-red-600 p-4 rounded-xl text-left hover:bg-red-700 transition">
              Logout
            </button>

          </div>

        </div>

      </div>

      {/* FOOTER */}
      <Footer />

    </div>
  );
};

export default Profile;