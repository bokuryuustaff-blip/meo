"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import type { PlaceSuggestion } from "@/lib/types";

interface Props {
  onSelect: (place: PlaceSuggestion) => void;
  isLoading: boolean;
}

export default function SearchForm({ onSelect, isLoading }: Props) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<PlaceSuggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [searching, setSearching] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // 外部クリックで閉じる
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const search = useCallback(async (q: string) => {
    if (q.length < 2) {
      setSuggestions([]);
      return;
    }
    setSearching(true);
    try {
      const res = await fetch(`/api/search-place?q=${encodeURIComponent(q)}`);
      const data = await res.json();
      setSuggestions(data.places || []);
      setShowSuggestions(true);
    } catch {
      setSuggestions([]);
    } finally {
      setSearching(false);
    }
  }, []);

  const handleChange = (value: string) => {
    setQuery(value);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => search(value), 300);
  };

  const handleSelect = (place: PlaceSuggestion) => {
    setQuery(place.name);
    setShowSuggestions(false);
    setSuggestions([]);
    onSelect(place);
  };

  return (
    <div ref={wrapperRef} className="relative w-full max-w-xl mx-auto">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => handleChange(e.target.value)}
          placeholder="店舗名 または 地域名 + 業種（例: 渋谷 美容院）"
          disabled={isLoading}
          className="w-full px-5 py-4 text-base border-2 border-gray-200 rounded-xl
                     focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none
                     transition-all disabled:bg-gray-50 disabled:text-gray-400
                     placeholder:text-gray-400"
        />
        {(searching || isLoading) && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2">
            <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
          </div>
        )}
      </div>

      {showSuggestions && suggestions.length > 0 && (
        <ul className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">
          {suggestions.map((place) => (
            <li key={place.placeId}>
              <button
                onClick={() => handleSelect(place)}
                className="w-full px-5 py-3 text-left hover:bg-blue-50 transition-colors
                           border-b border-gray-100 last:border-b-0"
              >
                <div className="font-medium text-gray-900">{place.name}</div>
                <div className="text-sm text-gray-500 mt-0.5 flex items-center gap-2">
                  <span>{place.address}</span>
                  {place.rating && (
                    <span className="text-yellow-500">
                      ★ {place.rating.toFixed(1)}
                      {place.reviewCount != null && (
                        <span className="text-gray-400 ml-1">
                          ({place.reviewCount})
                        </span>
                      )}
                    </span>
                  )}
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
