import React from 'react';

interface MediaDisplayProps {
  mediaType: 'video' | 'image';
  videoUrls: string[];
  imageUrls: string[];
  isLoading: boolean;
  loadingMessage: string;
  error: string | null;
}

const MediaDisplay: React.FC<MediaDisplayProps> = ({ mediaType, videoUrls, imageUrls, isLoading, loadingMessage, error }) => {
  const hasContent = (mediaType === 'video' && videoUrls.length > 0) || (mediaType === 'image' && imageUrls.length > 0);

  return (
    <div className="w-full max-w-3xl aspect-video bg-black rounded-lg shadow-2xl flex items-center justify-center border border-gray-300 dark:border-gray-700 overflow-hidden">
      {isLoading ? (
        <div className="text-center p-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400 mx-auto"></div>
          <p className="mt-4 text-gray-300">{loadingMessage}</p>
        </div>
      ) : error ? (
        <div className="text-center p-4">
          <p className="text-red-400 font-semibold">Error</p>
          <p className="text-gray-500 dark:text-gray-300 mt-2">{error}</p>
        </div>
      ) : hasContent ? (
        <>
          {mediaType === 'video' && videoUrls.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-2 w-full h-full place-items-center overflow-y-auto">
              {videoUrls.map((url, index) => (
                <div 
                  key={index} 
                  className={`w-full h-full flex items-center justify-center ${
                    videoUrls.length === 3 && index === 0 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <video
                    src={url}
                    controls
                    autoPlay
                    muted
                    loop
                    className="max-w-full max-h-full rounded-lg object-contain"
                  >
                    Your browser does not support the video tag.
                  </video>
                </div>
              ))}
            </div>
          )}
          {mediaType === 'image' && imageUrls.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-2 w-full h-full place-items-center overflow-y-auto">
              {imageUrls.map((url, index) => (
                <div 
                  key={index} 
                  className={`w-full h-full flex items-center justify-center ${
                    imageUrls.length === 3 && index === 0 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <img
                    src={url}
                    alt={`Generated content ${index + 1}`}
                    className="max-w-full max-h-full rounded-lg object-contain"
                  />
                </div>
              ))}
            </div>
          )}
        </>
      ) : (
        <div className="text-center text-gray-600 dark:text-gray-500 p-4">
          <p className="text-lg">Welcome to Sora Studio</p>
          <p>Describe your vision below to create a video or image.</p>
        </div>
      )}
    </div>
  );
};

export default MediaDisplay;