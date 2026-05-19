import { useState } from "react";
import { Link } from "react-router-dom";

import podcasts from "../data/podcasts";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Loader from "../components/Loader";

const Home = () => {

  // LOADING STATE
  const [loading, setLoading] = useState(false);

  // SEARCH STATE
  const [search, setSearch] = useState("");

  // CATEGORY STATE
  const [selectedCategory, setSelectedCategory] = useState("All");

  // PAGINATION STATE
  const [currentPage, setCurrentPage] = useState(1);

  // ITEMS PER PAGE
  const itemsPerPage = 2;

  // LOADER
  if (loading) {
    return <Loader />;
  }

  // FILTER PODCASTS
  const filteredPodcasts = podcasts.filter((podcast) => {

    const matchesSearch =
      podcast.title.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      podcast.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // PAGINATION
  const lastIndex = currentPage * itemsPerPage;

  const firstIndex = lastIndex - itemsPerPage;

  const currentItems = filteredPodcasts.slice(firstIndex, lastIndex);

  return (
    <div className="min-h-screen bg-black text-white">

      {/* NAVBAR */}
      <Navbar />

      <div className="p-6">

        {/* HERO SECTION */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-500 rounded-3xl p-10 mb-10">

          <h1 className="text-5xl font-bold">
            Discover Amazing Podcasts
          </h1>

          <p className="mt-4 text-lg">
            Stream your favorite podcasts anytime.
          </p>

        </div>

        {/* CATEGORY FILTER */}
        <div className="flex gap-4 overflow-x-auto mb-10">

          {["All", "Technology", "Business", "Health", "Motivation"].map(
            (category) => (

              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg whitespace-nowrap transition ${
                  selectedCategory === category
                    ? "bg-purple-600"
                    : "bg-gray-800"
                }`}
              >
                {category}
              </button>

            )
          )}

        </div>

        {/* SEARCH */}
        <div className="mb-8">

          <input
            type="text"
            placeholder="Search podcasts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-96 p-3 rounded-xl bg-gray-900 text-white outline-none"
          />

        </div>

        {/* CONTINUE LISTENING */}
        <h2 className="text-3xl font-bold mb-6">
          Continue Listening
        </h2>

        <div className="bg-gray-900 p-6 rounded-2xl mb-10 hover:bg-gray-800 transition">

          <h3 className="text-xl font-semibold">
            Tech Talks Episode 12
          </h3>

          <p className="text-gray-400 mt-2">
            Continue from 14:32 mins
          </p>

        </div>

        {/* RECENTLY PLAYED */}
        <h2 className="text-3xl font-bold mb-6">
          Recently Played
        </h2>

        <div className="bg-gray-900 p-6 rounded-2xl mb-10 hover:bg-gray-800 transition">

          <h3 className="text-xl font-semibold">
            Startup Stories Episode 5
          </h3>

          <p className="text-gray-400 mt-2">
            Played Yesterday
          </p>

        </div>

        {/* TRENDING */}
        <h2 className="text-3xl font-bold mb-6">
          Trending Podcasts
        </h2>

        {/* PODCAST GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          {currentItems.length > 0 ? (

            currentItems.map((podcast) => (

              <div
                key={podcast.id}
                className="bg-gray-900 rounded-2xl overflow-hidden hover:scale-105 transition duration-300"
              >

                {/* IMAGE */}
                <img
                  src={podcast.image}
                  alt={podcast.title}
                  className="h-52 w-full object-cover"
                />

                {/* CONTENT */}
                <div className="p-4">

                  <h3 className="text-xl font-semibold">
                    {podcast.title}
                  </h3>

                  <p className="text-gray-400 mt-2">
                    {podcast.category}
                  </p>

                  {/* PREMIUM LOCK */}
                  {podcast.premium ? (

                    <button className="mt-4 bg-red-600 px-4 py-2 rounded-lg">
                      Premium Only
                    </button>

                  ) : (

                    <Link to={`/podcast/${podcast.id}`}>

                      <button className="mt-4 bg-purple-600 px-4 py-2 rounded-lg hover:bg-purple-700 transition">
                        Listen Now
                      </button>

                    </Link>

                  )}

                </div>

              </div>

            ))

          ) : (

            <div className="col-span-full text-center text-gray-400 text-2xl mt-10">

              No Podcasts Found

            </div>

          )}

        </div>

        {/* PAGINATION */}
        <div className="flex gap-4 mt-10">

          <button
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="bg-purple-600 px-4 py-2 rounded-lg disabled:opacity-50"
          >
            Prev
          </button>

          <button
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={lastIndex >= filteredPodcasts.length}
            className="bg-purple-600 px-4 py-2 rounded-lg disabled:opacity-50"
          >
            Next
          </button>

        </div>

      </div>

      {/* FOOTER */}
      <Footer />

    </div>
  );
};

export default Home;