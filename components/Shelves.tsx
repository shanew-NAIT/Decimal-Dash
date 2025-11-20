import React from 'react';

interface ShelvesProps {
  children: React.ReactNode;
}

export const Shelves: React.FC<ShelvesProps> = ({ children }) => {
  return (
    <div className="w-full max-w-5xl mx-auto mt-10 px-4">
      <div className="bg-amber-800 rounded-lg p-4 shadow-2xl border-t-4 border-amber-700">
        {/* Top of shelf */}
        <div className="h-4 bg-amber-900 rounded-sm mb-8 shadow-md"></div>

        {/* The Shelf Space */}
        <div className="relative h-64 sm:h-80 w-full bg-[#3d2817] bookshelf-shadow rounded-md flex items-end justify-center px-8 sm:px-16 gap-2 sm:gap-4 border-b-[16px] border-amber-900">
           {children}
        </div>

        {/* Shelf Label Area */}
        <div className="mt-2 flex justify-center">
          <div className="bg-brass-gradient bg-yellow-600 px-6 py-1 rounded text-amber-100 text-xs font-bold uppercase tracking-widest shadow-inner border border-yellow-500">
            Sort from Lowest to Highest
          </div>
        </div>
      </div>
    </div>
  );
};