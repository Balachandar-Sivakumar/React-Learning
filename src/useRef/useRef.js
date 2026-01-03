import { useState, useRef, useEffect } from 'react';

// Reusable VideoPlayer component
function VideoPlayer({ isPlaying, src }) {
  // Ref to directly control the HTMLVideoElement
  const ref = useRef(null);

  // Side effect that runs whenever `isPlaying` changes
  useEffect(() => {
    if (!ref.current) return;

    // Play or pause the video based on state
    if (isPlaying) {
      ref.current.play();
    } else {
      ref.current.pause();
    }
  }, [isPlaying]);

  return (
    <video
      ref={ref}
      src={src}
      loop
      playsInline
      // Tailwind styles for layout and appearance
      className="w-full max-w-xl rounded-2xl shadow-lg border border-gray-200"
    />
  );
}

// Parent component that controls play / pause state
export default function Video() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="flex flex-col items-center gap-4 p-6">
      {/* Play / Pause button */}
      <button
        onClick={() => setIsPlaying(!isPlaying)}
        className="px-6 py-2 rounded-xl font-medium text-white 
                   bg-blue-600 hover:bg-blue-700 transition-colors"
      >
        {isPlaying ? 'Pause' : 'Play'}
      </button>

      {/* Video player */}
      <VideoPlayer
        isPlaying={isPlaying}
        src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
      />
    </div>
  );
}
