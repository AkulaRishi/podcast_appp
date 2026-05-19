const MiniPlayer = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-900 text-white p-4 flex justify-between items-center">

      <div>
        <h3 className="font-bold">
          Now Playing
        </h3>

        <p className="text-gray-400 text-sm">
          Tech Talks
        </p>
      </div>

      <audio controls>
        <source
          src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
          type="audio/mpeg"
        />
      </audio>

    </div>
  );
};

export default MiniPlayer;