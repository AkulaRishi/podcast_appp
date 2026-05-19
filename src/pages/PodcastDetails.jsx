import { useParams } from "react-router-dom";

import podcasts from "../data/podcasts";
import Navbar from "../components/Navbar";
import MiniPlayer from "../components/MiniPlayer";

const PodcastDetails = () => {

  const { id } = useParams();

  const podcast = podcasts.find(
    (p) => p.id === Number(id)
  );

  return (
    <div className="min-h-screen bg-black text-white">

      {/* NAVBAR */}
      <Navbar />

      <div className="p-6">

        {/* PODCAST IMAGE */}
        <img
          src={podcast.image}
          alt={podcast.title}
          className="w-full max-w-2xl rounded-3xl"
        />

        {/* PODCAST TITLE */}
        <h1 className="text-5xl font-bold mt-6">
          {podcast.title}
        </h1>

        {/* CATEGORY */}
        <p className="text-gray-400 mt-3 text-xl">
          {podcast.category}
        </p>

        {/* DESCRIPTION */}
        <p className="mt-6 text-lg text-gray-300 leading-8 max-w-3xl">
          Enjoy premium quality podcast episodes with
          amazing discussions, trending topics, expert
          interviews, and motivational stories.
        </p>

        {/* AUDIO PLAYER */}
        <div className="mt-8">

          <audio controls className="w-full">

            <source
              src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
              type="audio/mpeg"
            />

          </audio>

        </div>

        {/* EPISODES */}
        <div className="mt-10">

          <h2 className="text-3xl font-bold mb-6">
            Episodes
          </h2>

          <div className="space-y-4">

            <div className="bg-gray-900 p-4 rounded-xl">
              Episode 1 - Introduction to Podcast
            </div>

            <div className="bg-gray-900 p-4 rounded-xl">
              Episode 2 - Trending Topics
            </div>

            <div className="bg-gray-900 p-4 rounded-xl">
              Episode 3 - Expert Discussion
            </div>

          </div>

        </div>

        {/* RATINGS & REVIEWS */}
        <div className="mt-10">

          <h2 className="text-3xl font-bold mb-6">
            Ratings & Reviews
          </h2>

          <div className="space-y-4">

            <div className="bg-gray-900 p-4 rounded-xl">

              <h3 className="text-xl font-semibold">
                ⭐⭐⭐⭐⭐
              </h3>

              <p className="text-gray-300 mt-2">
                Amazing podcast content and excellent sound quality.
              </p>

            </div>

            <div className="bg-gray-900 p-4 rounded-xl">

              <h3 className="text-xl font-semibold">
                ⭐⭐⭐⭐
              </h3>

              <p className="text-gray-300 mt-2">
                Very informative episodes and engaging discussions.
              </p>

            </div>

            <div className="bg-gray-900 p-4 rounded-xl">

              <h3 className="text-xl font-semibold">
                ⭐⭐⭐⭐⭐
              </h3>

              <p className="text-gray-300 mt-2">
                One of the best podcasts for learning and motivation.
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* MINI PLAYER */}
      <MiniPlayer />

    </div>
  );
};

export default PodcastDetails;