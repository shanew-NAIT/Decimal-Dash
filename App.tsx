import React, { useState, useEffect, useCallback } from 'react';
import { BookData, Difficulty, GameState, CharacterMood } from './types';
import { generateBooksForLevel, getCharacterFeedback } from './services/geminiService';
import { Book } from './components/Book';
import { Character } from './components/Character';
import { Shelves } from './components/Shelves';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.MENU);
  const [difficulty, setDifficulty] = useState<Difficulty>(Difficulty.EASY);
  const [books, setBooks] = useState<BookData[]>([]);
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);
  
  // Character State
  const [mood, setMood] = useState<CharacterMood>(CharacterMood.HAPPY);
  const [message, setMessage] = useState<string>("Hi! I'm Dewey. Ready to organize the library?");
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Audio Context for simple effects (simulated)
  const playSound = (type: 'pop' | 'success' | 'error') => {
    // In a real app, play Audio here
  };

  const startGame = async (diff: Difficulty) => {
    setDifficulty(diff);
    setGameState(GameState.LOADING);
    setMood(CharacterMood.THINKING);
    setIsAiLoading(true);
    setMessage("Gathering books from the returns cart...");

    const newBooks = await generateBooksForLevel(diff);
    
    setBooks(newBooks);
    setGameState(GameState.PLAYING);
    setIsAiLoading(false);
    setMood(CharacterMood.NEUTRAL);
    setMessage("Tap a book to select it, then tap another spot to swap them. Order them by call number (smallest to largest)!");
  };

  const handleBookClick = (id: string) => {
    if (gameState !== GameState.PLAYING) return;

    if (selectedBookId === null) {
      // Select
      setSelectedBookId(id);
      playSound('pop');
      setMood(CharacterMood.THINKING);
      setMessage("Where should this one go?");
    } else if (selectedBookId === id) {
      // Deselect
      setSelectedBookId(null);
      setMood(CharacterMood.NEUTRAL);
      setMessage("Changed your mind?");
    } else {
      // Swap
      const newBooks = [...books];
      const index1 = newBooks.findIndex(b => b.id === selectedBookId);
      const index2 = newBooks.findIndex(b => b.id === id);
      
      [newBooks[index1], newBooks[index2]] = [newBooks[index2], newBooks[index1]];
      
      setBooks(newBooks);
      setSelectedBookId(null);
      playSound('pop');
      setMood(CharacterMood.NEUTRAL);
      setMessage("Moved! Looks better?");
    }
  };

  const checkOrder = async () => {
    setIsAiLoading(true);
    setMood(CharacterMood.THINKING);
    setMessage("Let me double-check your work...");

    // Sort logic based on Dewey Decimal (Numerical float comparison)
    const sortedBooks = [...books].sort((a, b) => {
        const numA = parseFloat(a.callNumber);
        const numB = parseFloat(b.callNumber);
        return numA - numB;
    });

    const isCorrect = books.every((book, index) => book.id === sortedBooks[index].id);

    const currentOrderString = books.map(b => `${b.callNumber} (${b.title})`);
    const feedback = await getCharacterFeedback(isCorrect, currentOrderString, difficulty);

    setIsAiLoading(false);
    setMessage(feedback);

    if (isCorrect) {
      setGameState(GameState.SUCCESS);
      setMood(CharacterMood.EXCITED);
      playSound('success');
    } else {
      setMood(CharacterMood.SAD);
      playSound('error');
    }
  };

  const resetGame = () => {
    setGameState(GameState.MENU);
    setMood(CharacterMood.HAPPY);
    setMessage("Ready for another round?");
  };

  // Render Logic
  return (
    <div className="min-h-screen w-full relative flex flex-col items-center">
      
      {/* Header */}
      <header className="w-full p-4 flex justify-between items-center bg-white/80 backdrop-blur-sm shadow-sm z-10">
        <h1 className="text-2xl md:text-3xl font-bold text-blue-600">Dewey's Decimal Dash</h1>
        <button 
          onClick={resetGame}
          className="px-4 py-2 text-sm font-bold text-gray-500 hover:text-blue-600 transition-colors"
        >
          Restart
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow w-full flex flex-col items-center justify-center relative pb-40">
        
        {gameState === GameState.MENU && (
          <div className="bg-white p-8 rounded-2xl shadow-2xl max-w-md w-full text-center animate-fade-in mx-4">
            <div className="mb-6 text-6xl">📚</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Select Difficulty</h2>
            <div className="space-y-3">
              <button 
                onClick={() => startGame(Difficulty.EASY)}
                className="w-full py-4 bg-green-500 hover:bg-green-600 text-white rounded-xl font-bold text-lg transition-transform hover:scale-105 shadow-lg"
              >
                Apprentice (Whole Numbers)
              </button>
              <button 
                onClick={() => startGame(Difficulty.MEDIUM)}
                className="w-full py-4 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-bold text-lg transition-transform hover:scale-105 shadow-lg"
              >
                Librarian (Decimals)
              </button>
              <button 
                onClick={() => startGame(Difficulty.HARD)}
                className="w-full py-4 bg-purple-500 hover:bg-purple-600 text-white rounded-xl font-bold text-lg transition-transform hover:scale-105 shadow-lg"
              >
                Master (Complex)
              </button>
            </div>
          </div>
        )}

        {gameState === GameState.LOADING && (
          <div className="flex flex-col items-center gap-4">
             <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
             <p className="text-blue-800 font-medium animate-pulse">Fetching books from the archives...</p>
          </div>
        )}

        {(gameState === GameState.PLAYING || gameState === GameState.SUCCESS) && (
          <>
            <Shelves>
              {books.map((book) => (
                <Book 
                  key={book.id}
                  book={book}
                  isSelected={selectedBookId === book.id}
                  onClick={() => handleBookClick(book.id)}
                />
              ))}
            </Shelves>

            <div className="mt-8 flex gap-4 z-20">
              {gameState === GameState.PLAYING && (
                <button
                  onClick={checkOrder}
                  disabled={isAiLoading}
                  className="px-8 py-3 bg-yellow-500 hover:bg-yellow-400 text-yellow-900 font-bold rounded-full shadow-lg transform transition-all active:scale-95 border-b-4 border-yellow-600 disabled:opacity-50"
                >
                  Check Order
                </button>
              )}
              
              {gameState === GameState.SUCCESS && (
                <button
                  onClick={() => startGame(difficulty)}
                  className="px-8 py-3 bg-green-500 hover:bg-green-400 text-white font-bold rounded-full shadow-lg animate-bounce border-b-4 border-green-700"
                >
                  Next Batch ->
                </button>
              )}
            </div>
          </>
        )}

      </main>

      {/* The Character Overlay */}
      <Character mood={mood} message={message} isLoading={isAiLoading} />

      {/* Background Decoration */}
      <div className="fixed inset-0 -z-10 opacity-20 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-200 via-sky-100 to-sky-50"></div>
    </div>
  );
};

export default App;