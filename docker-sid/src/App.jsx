import { useState, useEffect } from 'react';
import './index.css';

function App() {
  const [count, setCount] = useState(0);
  const [joke, setJoke] = useState({ setup: '', punchline: '' });
  const [isLoading, setIsLoading] = useState(false);

  const fetchJoke = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('https://official-joke-api.appspot.com/random_joke');
      const data = await response.json();
      setJoke({ setup: data.setup, punchline: data.punchline });
    } catch (error) {
      setJoke({ setup: 'Oops!', punchline: 'Something went wrong, try again!' });
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchJoke();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full transform transition-all duration-500 hover:scale-105">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Docker-Sid</h1>
        <div className="flex flex-col items-center space-y-6">
          <div className="text-center">
            <p className="text-lg text-gray-600 mb-2">Click to increment</p>
            <button
              className="bg-indigo-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors duration-300"
              onClick={() => setCount(count + 1)}
            >
              Count: {count}
            </button>
          </div>
          <div className="bg-gray-50 rounded-lg p-6 w-full animate-fadeIn">
            <h2 className="text-xl font-semibold text-gray-700 mb-3">Random Joke</h2>
            {isLoading ? (
              <p className="text-gray-500 italic">Loading joke...</p>
            ) : (
              <>
                <p className="text-gray-600">{joke.setup}</p>
                <p className="text-indigo-600 font-medium mt-2">{joke.punchline}</p>
              </>
            )}
            <button
              className="mt-4 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors duration-300"
              onClick={fetchJoke}
              disabled={isLoading}
            >
              {isLoading ? 'Fetching...' : 'Get New Joke'}
            </button>
          </div>
        </div>
        <p className="mt-6 text-center text-gray-500 text-sm">
          Built with Vite, React, aaDocker, and Tailwind CSS
        </p>
      </div>
    </div>
  );
}

export default App;