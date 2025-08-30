import { useCallback, useEffect, useState } from "@lynx-js/react";

import "./App.css";

interface Quote {
  text: string;
  author: string;
}

interface AppProps {
  onRender?: () => void;
}

const quotes: Quote[] = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Life is what happens to you while you're busy making other plans.", author: "John Lennon" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { text: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle" },
  { text: "The only impossible journey is the one you never begin.", author: "Tony Robbins" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "The way to get started is to quit talking and begin doing.", author: "Walt Disney" },
  { text: "Don't let yesterday take up too much of today.", author: "Will Rogers" },
  { text: "You learn more from failure than from success.", author: "Unknown" },
  { text: "If you are not willing to risk the usual, you will have to settle for the ordinary.", author: "Jim Rohn" },
];

export function App({ onRender }: AppProps) {
  const [currentQuote, setCurrentQuote] = useState<Quote>(quotes[0]);
  const [favorites, setFavorites] = useState<Quote[]>([]);
  const [showFavorites, setShowFavorites] = useState(false);

  useEffect(() => {
    console.info("Quote of the Day App");
    onRender?.();
    getRandomQuote();
    loadFavorites();
  }, [onRender]);

  const getRandomQuote = useCallback(() => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setCurrentQuote(quotes[randomIndex]);
  }, []);

  const toggleFavorite = useCallback(() => {
    const isFavorite = favorites.some(fav => fav.text === currentQuote.text);
    
    if (isFavorite) {
      const newFavorites = favorites.filter(fav => fav.text !== currentQuote.text);
      setFavorites(newFavorites);
      saveFavorites(newFavorites);
    } else {
      const newFavorites = [...favorites, currentQuote];
      setFavorites(newFavorites);
      saveFavorites(newFavorites);
    }
  }, [currentQuote, favorites]);

  const shareQuote = useCallback(() => {
    const text = `"${currentQuote.text}" - ${currentQuote.author}`;
    if (navigator.share) {
      navigator.share({ text });
    } else {
      navigator.clipboard.writeText(text);
      console.log("Quote copied to clipboard!");
    }
  }, [currentQuote]);

  const saveFavorites = (favs: Quote[]) => {
    try {
      localStorage.setItem('favoriteQuotes', JSON.stringify(favs));
    } catch (e) {
      console.log("Could not save favorites");
    }
  };

  const loadFavorites = () => {
    try {
      const saved = localStorage.getItem('favoriteQuotes');
      if (saved) {
        setFavorites(JSON.parse(saved));
      }
    } catch (e) {
      console.log("Could not load favorites");
    }
  };

  const isFavorite = favorites.some(fav => fav.text === currentQuote.text);

  return (
    <page>
      <view className="Background" />
      <view className="App">
        <view className="Header">
          <text className="Title">Quote of the Day</text>
          <text className="Subtitle">Daily Inspiration</text>
        </view>

        {!showFavorites ? (
          <view className="QuoteContainer">
            <view className="QuoteCard">
              <text className="QuoteText">"{currentQuote.text}"</text>
              <text className="QuoteAuthor">- {currentQuote.author}</text>
            </view>

            <view className="ButtonRow">
              <view className="Button" bindtap={getRandomQuote}>
                <text className="ButtonText">New Quote</text>
              </view>
              <view className={`Button ${isFavorite ? 'Button--favorite' : ''}`} bindtap={toggleFavorite}>
                <text className="ButtonText">{isFavorite ? '❤️' : '🤍'}</text>
              </view>
              <view className="Button" bindtap={shareQuote}>
                <text className="ButtonText">Share</text>
              </view>
            </view>
          </view>
        ) : (
          <view className="FavoritesContainer">
            <text className="SectionTitle">Favorite Quotes ({favorites.length})</text>
            {favorites.length > 0 ? (
              <scroll-view className="FavoritesList">
                {favorites.map((quote, index) => (
                  <view key={index} className="FavoriteQuote">
                    <text className="FavoriteText">"{quote.text}"</text>
                    <text className="FavoriteAuthor">- {quote.author}</text>
                  </view>
                ))}
              </scroll-view>
            ) : (
              <text className="EmptyMessage">No favorite quotes yet!</text>
            )}
          </view>
        )}

        <view className="TabBar">
          <view 
            className={`Tab ${!showFavorites ? 'Tab--active' : ''}`} 
            bindtap={() => setShowFavorites(false)}
          >
            <text className="TabText">Today</text>
          </view>
          <view 
            className={`Tab ${showFavorites ? 'Tab--active' : ''}`} 
            bindtap={() => setShowFavorites(true)}
          >
            <text className="TabText">Favorites</text>
          </view>
        </view>
      </view>
    </page>
  );
}
