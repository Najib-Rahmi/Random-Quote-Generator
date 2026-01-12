import React, { useState } from "react";
const quotes = [
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
  },
  {
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt",
  },
  {
    text: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt",
  },
  {
    text: "You miss 100% of the shots you don't take.",
    author: "Wayne Gretzky",
  },
  {
    text: "The best way to predict the future is to create it.",
    author: "Peter Drucker",
  },
  {
    text: "Keep your face always toward the sunshine—and shadows will fall behind you.",
    author: "Walt Whitman",
  },
  {
    text: "The only limit to our realization of tomorrow will be our doubts of today.",
    author: "Franklin D. Roosevelt",
  },
  {
    text: "Life is what happens to you while you're busy making other plans.",
    author: "John Lennon",
  },
  { text: "The purpose of life is a life of purpose.", author: "Robert Byrne" },
  {
    text: "You can't build a reputation on what you are going to do.",
    author: "Henry Ford",
  },
];

function Quote() {
  const [currentQuote, setCurrentQuote] = useState(0);

  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setCurrentQuote(randomIndex);
  };
  return (
    <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-2xl p-8 text-center">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">
        Random Quote Generator
      </h1>
      <div className="mb-8">
        <blockquote className="text-2xl font-medium text-gray-700 italic mb-4">
          "{quotes[currentQuote].text}"
        </blockquote>
        <cite className="text-lg text-gray-600">
          - {quotes[currentQuote].author}
        </cite>
      </div>
      <button
        onClick={getRandomQuote}
        className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-full transition duration-300 ease-in-out transform hover:scale-105">
        Get New Quote
      </button>
    </div>
  );
}

export default Quote;
