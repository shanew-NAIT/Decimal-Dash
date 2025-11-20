import React from 'react';
import { CharacterMood } from '../types';

interface CharacterProps {
  mood: CharacterMood;
  message: string;
  isLoading?: boolean;
}

export const Character: React.FC<CharacterProps> = ({ mood, message, isLoading }) => {
  
  // In a real app, user would replace this URL with their uploaded image
  // We use a style that matches the "Blue Bird Plushie" description
  const imageUrl = "https://images.unsplash.com/photo-1598266080021-1985d2778471?w=400&h=400&fit=crop&q=80"; 

  return (
    <div className="fixed bottom-0 left-0 z-50 p-4 flex flex-col sm:flex-row items-end sm:items-center gap-4 w-full max-w-4xl pointer-events-none">
      
      {/* The Plushie Avatar */}
      <div className={`
        relative w-32 h-32 sm:w-40 sm:h-40 flex-shrink-0 
        transition-transform duration-500 ease-in-out
        pointer-events-auto
        ${mood === CharacterMood.EXCITED || mood === CharacterMood.HAPPY ? 'animate-bounce' : ''}
      `}>
         {/* Placeholder for the specific user image - Using a rounded container with the image */}
         <div className="w-full h-full rounded-full border-4 border-white shadow-2xl overflow-hidden bg-blue-200 relative">
            {/* 
              NOTE: This img tag is where the user's specific plushie image would go.
              For now, we use a generic cute blue bird representation or fallback.
            */}
            <img 
              src="https://images.unsplash.com/photo-1552728089-57bdde30beb8?q=80&w=400&auto=format&fit=crop" 
              alt="Dewey the Blue Bird" 
              className="w-full h-full object-cover transform scale-110"
            />
            
            {/* Mood Overlay (Eyes/Expression modifiers could go here conceptually) */}
            {mood === CharacterMood.THINKING && (
               <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
                 <span className="text-4xl">🤔</span>
               </div>
            )}
            {mood === CharacterMood.SAD && (
               <div className="absolute inset-0 bg-blue-900/20 flex items-center justify-center">
                 <span className="text-4xl">😢</span>
               </div>
            )}
         </div>
      </div>

      {/* Speech Bubble */}
      <div className="pointer-events-auto bg-white border-2 border-blue-200 rounded-2xl rounded-bl-none p-6 shadow-xl max-w-lg animate-fade-in mb-8 mx-4 sm:mx-0">
        <h3 className="font-bold text-blue-600 mb-1 uppercase text-sm tracking-wider">Dewey</h3>
        <p className="text-gray-700 text-lg leading-relaxed font-medium">
          {isLoading ? (
            <span className="flex items-center gap-2">
              Thinking up some good books... 
              <span className="animate-pulse">📚</span>
            </span>
          ) : message}
        </p>
      </div>
    </div>
  );
};