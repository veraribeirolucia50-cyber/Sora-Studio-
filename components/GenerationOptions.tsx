import React from 'react';

type GenerationType = 'video' | 'image';

interface GenerationOptionsProps {
  generationType: GenerationType;
  setGenerationType: (type: GenerationType) => void;
  quantity: number;
  setQuantity: (quantity: number) => void;
  isLoading: boolean;
}

const GenerationOptions: React.FC<GenerationOptionsProps> = ({
  generationType,
  setGenerationType,
  quantity,
  setQuantity,
  isLoading,
}) => {
  const quantities = [1, 2, 3];

  const typeButtonClasses = (isActive: boolean) =>
    `px-3 py-1 text-sm font-medium rounded-md transition-colors ${
      isActive ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
    } disabled:opacity-50 disabled:cursor-not-allowed`;

  const quantityButtonClasses = (isActive: boolean) =>
    `w-8 h-8 flex items-center justify-center text-sm font-medium rounded-md transition-colors ${
      isActive ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
    } disabled:bg-gray-100 dark:disabled:bg-gray-800 disabled:text-gray-400 dark:disabled:text-gray-500 disabled:cursor-not-allowed`;

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
      {/* Generation Type Selector */}
      <div className="flex items-center gap-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg p-1">
        <button
          onClick={() => setGenerationType('video')}
          className={typeButtonClasses(generationType === 'video')}
          disabled={isLoading}
          aria-pressed={generationType === 'video'}
        >
          Video
        </button>
        <button
          onClick={() => setGenerationType('image')}
          className={typeButtonClasses(generationType === 'image')}
          disabled={isLoading}
          aria-pressed={generationType === 'image'}
        >
          Image
        </button>
      </div>

      {/* Quantity Selector */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-600 dark:text-gray-400">
          Quantity:
        </span>
        <div className="flex items-center gap-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg p-1">
          {quantities.map((q) => (
            <button
              key={q}
              onClick={() => setQuantity(q)}
              className={quantityButtonClasses(quantity === q)}
              disabled={isLoading}
              aria-pressed={quantity === q}
            >
              {q}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GenerationOptions;