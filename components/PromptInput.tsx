import React from 'react';
import { SendIcon } from './icons/SendIcon';

interface PromptInputProps {
  prompt: string;
  onPromptChange: (prompt: string) => void;
  onSend: () => void;
  isLoading: boolean;
}

const PromptInput: React.FC<PromptInputProps> = ({ prompt, onPromptChange, onSend, isLoading }) => {
  const isSendDisabled = !prompt.trim() || isLoading;

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      onSend();
    }
  };

  return (
    <div className="flex items-center w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-md p-2">
      <textarea
        value={prompt}
        onChange={(e) => onPromptChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="A cinematic shot of a hamster wizard casting a spell..."
        className="flex-grow bg-transparent text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none resize-none"
        rows={1}
        disabled={isLoading}
      />
      <button
        onClick={onSend}
        disabled={isSendDisabled}
        className={`ml-2 p-2 rounded-full transition-colors duration-200 ${
          isSendDisabled ? 'bg-transparent text-gray-400 dark:text-gray-500' : 'bg-blue-600 text-white hover:bg-blue-500'
        }`}
        aria-label="Send"
      >
        <SendIcon className="w-5 h-5" />
      </button>
    </div>
  );
};

export default PromptInput;