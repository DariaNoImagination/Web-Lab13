import React, { useState, useMemo } from 'react';
import './App.css';
import Header from './components/Header';
import ArtistList from './components/ArtistList';
import { initialArtists } from './data/artists';
import { useLocalStorage } from './hooks/useLocalStorage';
import { getTagBySlug } from './data/tags';


const getAvailableGenres = (artists) => {
  const genresMap = new Map();
  artists.forEach(artist => {
    if (artist.genre && !genresMap.has(artist.genre.toLowerCase())) {
      genresMap.set(artist.genre.toLowerCase(), {
        id: genresMap.size + 1,
        name: artist.genre,
        slug: artist.genre.toLowerCase()
      });
    }
  });
  return Array.from(genresMap.values());
};

function App() {
  const [artists, setArtists] = useLocalStorage('artists', initialArtists);
  const [selectedTag, setSelectedTag] = useState(null);
  const [selectedGenre, setSelectedGenre] = useState('');

  const [formStartYear, setFormStartYear] = useState('');
  const [formEndYear, setFormEndYear] = useState('');
  const [formToPresent, setFormToPresent] = useState(false);


  const [activeStartYear, setActiveStartYear] = useState('');
  const [activeEndYear, setActiveEndYear] = useState('');
  const [activeToPresent, setActiveToPresent] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);


  const availableGenres = useMemo(() => getAvailableGenres(artists), [artists]);


  const applyFilters = () => {
    setActiveStartYear(formStartYear);
    setActiveEndYear(formEndYear);
    setActiveToPresent(formToPresent);
    setCurrentPage(1);
  };


  const resetFilters = () => {
    setFormStartYear('');
    setFormEndYear('');
    setFormToPresent(false);
    setActiveStartYear('');
    setActiveEndYear('');
    setActiveToPresent(false);
    setSelectedTag(null);
    setSelectedGenre('');
    setCurrentPage(1);
  };


  const filteredArtists = useMemo(() => {
    let filtered = [...artists];

    // Фильтр по жанру
    if (selectedGenre) {
      filtered = filtered.filter(artist =>
        artist.genre && artist.genre.toLowerCase() === selectedGenre.toLowerCase()
      );
    }


    if (selectedTag) {
      const tagObj = getTagBySlug(selectedTag);
      if (tagObj) {
        filtered = filtered.filter(artist =>
          artist.tags && artist.tags.includes(tagObj.id)
        );
      }
    }


    if (activeStartYear) {
      filtered = filtered.filter(artist => {
        if (activeToPresent) {
          return artist.active_from === parseInt(activeStartYear) && !artist.active_to;
        } else if (activeEndYear) {
          return artist.active_from === parseInt(activeStartYear) && artist.active_to === parseInt(activeEndYear);
        } else if (activeStartYear) {
          return artist.active_from === parseInt(activeStartYear);
        }
        return true;
      });
    }

    return filtered;
  }, [artists, selectedGenre, selectedTag, activeStartYear, activeEndYear, activeToPresent]);


  const artistsPerPage = 5;
  const totalPages = Math.ceil(filteredArtists.length / artistsPerPage);
  const paginatedArtists = useMemo(() => {
    const start = (currentPage - 1) * artistsPerPage;
    return filteredArtists.slice(start, start + artistsPerPage);
  }, [filteredArtists, currentPage]);

  const handleToggleFavorite = (artistId) => {
    setArtists(prev => prev.map(artist =>
      artist.id === artistId
        ? { ...artist, isFavorite: !artist.isFavorite }
        : artist
    ));
  };

  const handleTagChange = (tagSlug) => {
    setSelectedTag(tagSlug);
    setCurrentPage(1);
  };

  const handleGenreChange = (genreSlug) => {
    setSelectedGenre(genreSlug);
    setCurrentPage(1);
  };

  const handleAddArtist = (newArtist) => {
    setArtists(prev => [...prev, newArtist]);
  };

  const yearsRange = Array.from({ length: 47 }, (_, i) => 1980 + i);

  return (
    <div className="app">
      <Header />
      <div className="main-container">
        <main className="content">
          <ArtistList
            artists={paginatedArtists}
            allArtists={filteredArtists}
            selectedTag={selectedTag}
            onTagChange={handleTagChange}
            onAddArtist={handleAddArtist}
            onToggleFavorite={handleToggleFavorite}
            formStartYear={formStartYear}
            formEndYear={formEndYear}
            formToPresent={formToPresent}
            onFormStartYearChange={setFormStartYear}
            onFormEndYearChange={setFormEndYear}
            onFormToPresentChange={setFormToPresent}
            onApplyFilters={applyFilters}
            onResetFilters={resetFilters}
            yearsRange={yearsRange}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            availableGenres={availableGenres}
            selectedGenre={selectedGenre}
            onGenreChange={handleGenreChange}
          />
        </main>
      </div>
    </div>
  );
}

export default App;