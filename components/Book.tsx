import React from 'react';
import { BookData } from '../types';

interface BookProps {
  book: BookData;
  isSelected: boolean;
  onClick: () => void;
}

export const Book: React.FC<BookProps> = ({ book, isSelected, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className={`
        relative flex flex-col items-center justify-end 
        w-16 sm:w-20 md:w-24 
        transition-all duration-300 cursor-pointer
        hover:-translate-y-4 hover:shadow-xl
        ${isSelected ? '-translate-y-6 shadow-2xl ring-4 ring-yellow-400 z-10' : 'shadow-md'}
      `}
      style={{ height: `${book.height * 4}px` }} // Scale height
    >
      {/* Book Spine */}
      <div className={`w-full h-full ${book.color} rounded-sm border-l border-white/20 border-r border-black/20 flex flex-col justify-between py-4 overflow-hidden`}>
        
        {/* Spine Decoration Top */}
        <div className="w-full h-4 bg-white/10 border-t border-b border-white/20 mb-2"></div>
        
        {/* Title (Vertical Text) */}
        <div className="flex-grow flex items-center justify-center overflow-hidden px-1">
          <span 
            className="whitespace-nowrap font-bold text-white text-xs sm:text-sm tracking-wide drop-shadow-md"
            style={{ writingMode: 'vertical-rl', textOrientation: 'mixed', transform: 'rotate(180deg)' }}
          >
            {book.title}
          </span>
        </div>

        {/* Sticker */}
        <div className="mt-4 mx-auto bg-white w-12 h-12 rounded shadow-inner flex flex-col items-center justify-center p-1">
          <span className="text-[10px] font-bold text-black leading-tight text-center break-words w-full">
            {book.callNumber}
          </span>
          <span className="text-[8px] text-gray-600 font-mono">
            {book.author.substring(0, 3).toUpperCase()}
          </span>
        </div>
      </div>
    </div>
  );
};