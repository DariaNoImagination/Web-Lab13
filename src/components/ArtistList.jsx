import React, { useState, useMemo } from 'react';
import ArtistCard from './ArtistCard';
import Sidebar from './Sidebar';
import Pagination from './Pagination';
import GenresModal from './GenresModal';
import AddArtistForm from './AddArtistForm';
import { getTagBySlug } from '../data/tags';
import './ArtistList.css';

function ArtistList({
  allArtists,
  selectedTag,
  onTagChange,
  onSelectArtist,
  onToggleFavorite,
  onAddArtist,
  formStartYear,
  formEndYear,
  formToPresent,
  onFormStartYearChange,
  onFormEndYearChange,
  onFormToPresentChange,
  onApplyFilters,
  onResetFilters,
  yearsRange,
  currentPage,
  onPageChange,
  availableGenres,
  onGenreChange
}) {
  const [isGenresModalOpen, setIsGenresModalOpen] = useState(false);
  const [sortBy, setSortBy] = useState('name-asc');

  const openGenresModal = () => {
    setIsGenresModalOpen(true);
  };

  const closeGenresModal = () => {
    setIsGenresModalOpen(false);
  };

  const handleSelectGenre = (genreSlug) => {
    onGenreChange(genreSlug);
    closeGenresModal();
  };


  const getSelectedTagName = () => {
    if (!selectedTag) return null;
    const tag = getTagBySlug(selectedTag);
    return tag ? tag.tag : selectedTag;
  };


  const sortedAllArtists = useMemo(() => {
    if (!allArtists || allArtists.length === 0) return [];

    const sorted = [...allArtists];

    switch (sortBy) {
      case 'name-asc':
        return sorted.sort((a, b) => a.title.localeCompare(b.title));
      case 'name-desc':
        return sorted.sort((a, b) => b.title.localeCompare(a.title));
      case 'career-asc':
        return sorted.sort((a, b) => {
          const lengthA = a.active_to ? a.active_to - a.active_from : (2026 - a.active_from);
          const lengthB = b.active_to ? b.active_to - b.active_from : (2026 - b.active_from);
          return lengthA - lengthB;
        });
      case 'career-desc':
        return sorted.sort((a, b) => {
          const lengthA = a.active_to ? a.active_to - a.active_from : (2026 - a.active_from);
          const lengthB = b.active_to ? b.active_to - b.active_from : (2026 - b.active_from);
          return lengthB - lengthA;
        });
      default:
        return sorted;
    }
  }, [allArtists, sortBy]);


  const artistsPerPage = 5;
  const paginatedSortedArtists = useMemo(() => {
    const start = (currentPage - 1) * artistsPerPage;
    return sortedAllArtists.slice(start, start + artistsPerPage);
  }, [sortedAllArtists, currentPage]);


  const sortedTotalPages = Math.ceil(sortedAllArtists.length / artistsPerPage);

  return (
    <div className="artist-list-container">
      <h1>Музыкальные исполнители</h1>


      <div className="active-filters">
        {selectedTag && (
          <div className="active-filter">
            <span className="filter-label">Тег:</span>
            <span className="filter-value">{getSelectedTagName()}</span>
            <button
              className="remove-filter"
              onClick={() => onTagChange(null)}
            >
              ✕
            </button>
          </div>
        )}
      </div>


      <div className="filters-header">
        <div className="filter-links">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onResetFilters();
            }}
          >
            Все исполнители
          </a>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              openGenresModal();
            }}
          >
            По жанрам
          </a>
        </div>


        <div className="sort-section">
          <label className="sort-label">Сортировать по:</label>
          <select
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value);
              onPageChange(1);
            }}
            className="sort-select"
          >
            <option value="name-asc">Название (A-Z)</option>
            <option value="name-desc">Название (Z-A)</option>
            <option value="career-asc">Длительность карьеры (возрастание)</option>
            <option value="career-desc">Длительность карьеры (убывание)</option>
          </select>
        </div>

        <div className="year-filter">
          <div className="year-form">
            <label>Период активности:</label>

            <div className="styled-select">
              <select
                value={formStartYear}
                onChange={(e) => onFormStartYearChange(e.target.value)}
              >
                <option value="">С года</option>
                {yearsRange.map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>

            <span className="separator">→</span>

            <div className="styled-select">
              <select
                value={formEndYear}
                onChange={(e) => onFormEndYearChange(e.target.value)}
                disabled={formToPresent}
              >
                <option value="">По год</option>
                {yearsRange.map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>

            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={formToPresent}
                onChange={(e) => onFormToPresentChange(e.target.checked)}
              />
              <span>По настоящее время</span>
            </label>

            <button type="button" onClick={onApplyFilters} className="filter-submit">
              🔍 Показать
            </button>

          </div>
        </div>
      </div>

      {sortedAllArtists.length === 0 ? (
        <div className="no-results">
          <p>Нет исполнителей, соответствующих выбранным фильтрам</p>

        </div>
      ) : (
        <>

          <ul className="artist-list">
            {paginatedSortedArtists.map(artist => (
              <ArtistCard
                key={artist.id}
                artist={artist}
                onToggleFavorite={onToggleFavorite}
                onSelectArtist={onSelectArtist}
              />
            ))}
          </ul>
        </>
      )}

      <Sidebar
        artists={sortedAllArtists}
        selectedTag={selectedTag}
        onTagChange={onTagChange}
      />


      <AddArtistForm onAddArtist={onAddArtist} />

      <Pagination
        currentPage={currentPage}
        totalPages={sortedTotalPages}
        onPageChange={onPageChange}
      />


      {isGenresModalOpen && (
        <GenresModal
          genres={availableGenres}
          onClose={closeGenresModal}
          onSelectGenre={handleSelectGenre}
        />
      )}
    </div>
  );
}

export default ArtistList;