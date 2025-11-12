import React, { useState, useRef, useEffect } from 'react';
import { Model } from '../types';
import ModelSelector from './ModelSelector';
import GenerationOptions from './GenerationOptions';
import { GearIcon } from './icons/GearIcon';
import { SunIcon } from './icons/SunIcon';
import { MoonIcon } from './icons/MoonIcon';
import { useTheme } from '../hooks/useTheme';
import { GenerationType } from '../App';

interface SettingsPanelProps {
  models: Model[];
  selectedModel: Model;
  onSelectModel: (model: Model) => void;
  generationType: GenerationType;
  setGenerationType: (type: GenerationType) => void;
  quantity: number;
  setQuantity: (quantity: number) => void;
  isLoading: boolean;
}

const SettingsPanel: React.FC<SettingsPanelProps> = (props) => {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [theme, setTheme] = useTheme();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [wrapperRef]);

  return (
    <div className="relative" ref={wrapperRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 text-sm font-medium rounded-full transition-colors bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 dark:focus:ring-offset-gray-900 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={props.isLoading}
        aria-label="Open settings"
      >
        <GearIcon className="w-5 h-5" />
      </button>

      {isOpen && (
        <div className="origin-bottom-right absolute bottom-full mb-2 right-0 w-80 rounded-md shadow-lg bg-white dark:bg-gray-800 ring-1 ring-black ring-opacity-5 focus:outline-none p-4 space-y-4 z-20">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Settings</h3>
            
            <div className="space-y-3">
              <ModelSelector
                models={props.models}
                selectedModel={props.selectedModel}
                onSelectModel={props.onSelectModel}
                disabled={props.models.length <= 1}
              />
              <GenerationOptions
                  generationType={props.generationType}
                  setGenerationType={props.setGenerationType}
                  quantity={props.quantity}
                  setQuantity={props.setQuantity}
                  isLoading={props.isLoading}
                />
            </div>
            
            <div className="border-t border-gray-200 dark:border-gray-700"></div>

            <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Theme</label>
                <div className="flex items-center gap-1 bg-gray-200 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg p-1">
                    <button onClick={() => setTheme('light')} className={`p-1.5 rounded-md ${theme === 'light' ? 'bg-blue-500 text-white' : 'text-gray-500 hover:bg-gray-300 dark:hover:bg-gray-700'}`} aria-label="Light"><SunIcon className="w-5 h-5"/></button>
                    <button onClick={() => setTheme('dark')} className={`p-1.5 rounded-md ${theme === 'dark' ? 'bg-blue-500 text-white' : 'text-gray-500 hover:bg-gray-300 dark:hover:bg-gray-700'}`} aria-label="Dark"><MoonIcon className="w-5 h-5"/></button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default SettingsPanel;