import React, { useState } from 'react';
import './AddArtist.css';
import {initialArtists} from "../data/artists.js";


function AddArtistForm({ onAddArtist }) {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    genre: '',
    genre_id: '',
    content: '',
    tags: [],
    active_from: '',
    active_to: '',
    photo: null
  });

  const [errors, setErrors] = useState({});
  const [photoPreview, setPhotoPreview] = useState(null);
  const [touched, setTouched] = useState({}); // Для отслеживания touched полей
  const [nextId, setNextId] = useState(initialArtists.length + 1);

  const genres = [
    { id: 1, title: 'Поп' },
    { id: 2, title: 'Рок' },
    { id: 3, title: 'R&B' }
  ];

  const tagsList = [
    { id: 1, tag: 'Мужчины', slug: 'man' },
    { id: 2, tag: 'Женщины', slug: 'woman' },
    { id: 3, tag: 'Сольные исполнители', slug: 'solo' },
    { id: 4, tag: 'Группы', slug: 'group' }
  ];

  // Валидация названия
  const validateTitle = (title) => {
    if (!title.trim()) {
      return 'Пожалуйста, введите имя исполнителя';
    }
    if (title.trim().length < 2) {
      return 'Минимум 2 символа';
    }
    if (title.trim().length > 255) {
      return 'Имя не должно превышать 255 символов';
    }
    return '';
  };

  // Валидация описания
  const validateContent = (content) => {
    if (content && content.length < 10) {
      return 'Минимум 10 символов';
    }
    if (content && content.length > 5000) {
      return 'Максимум 5000 символов';
    }
    return '';
  };

  // Валидация года начала
  const validateActiveFrom = (active_from) => {
    if (!active_from) {
      return 'Пожалуйста, введите год начала карьеры';
    }
    const year = parseInt(active_from);
    if (isNaN(year)) {
      return 'Введите корректный год';
    }
    if (year < 1900) {
      return 'Год начала должен быть не ранее 1900';
    }
    if (year > 2026) {
      return 'Год начала не может быть позже 2026';
    }
    return '';
  };

  // Валидация года окончания
  const validateActiveTo = (active_to, active_from) => {
    if (!active_to) return '';
    const year = parseInt(active_to);
    if (isNaN(year)) {
      return 'Введите корректный год';
    }
    if (year < 1900) {
      return 'Год окончания не может быть раньше 1900';
    }
    if (year > 2026) {
      return 'Год окончания не может быть позже 2026';
    }
    if (active_from && year < parseInt(active_from)) {
      return 'Год окончания не может быть раньше года начала';
    }
    return '';
  };

  // Валидация жанра
  const validateGenre = (genre_id) => {
    if (!genre_id) {
      return 'Выберите жанр исполнителя';
    }
    return '';
  };

  // Обработка изменения полей
  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    if (type === 'file') {
      const file = files[0];
      setFormData({ ...formData, photo: file });

      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPhotoPreview(reader.result);
        };
        reader.readAsDataURL(file);
      } else {
        setPhotoPreview(null);
      }
    } else if (type === 'checkbox') {
      if (name === 'tags') {
        const tagId = parseInt(value);
        if (checked) {
          setFormData({ ...formData, tags: [...formData.tags, tagId] });
        } else {
          setFormData({ ...formData, tags: formData.tags.filter(id => id !== tagId) });
        }
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }


    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };


  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));

    let error = '';
    if (name === 'active_from') {
      error = validateActiveFrom(value);
    } else if (name === 'active_to') {
      error = validateActiveTo(value, formData.active_from);
    } else if (name === 'title') {
      error = validateTitle(value);
    } else if (name === 'content') {
      error = validateContent(value);
    }

    if (error) {
      setErrors(prev => ({ ...prev, [name]: error }));
    } else {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Обработка выбора жанра
  const handleGenreChange = (e) => {
    const genreId = parseInt(e.target.value);
    const genre = genres.find(g => g.id === genreId);
    setFormData({
      ...formData,
      genre_id: genreId,
      genre: genre ? genre.title : ''
    });

    const error = validateGenre(genreId);
    setErrors(prev => ({ ...prev, genre: error }));
    setTouched(prev => ({ ...prev, genre: true }));
  };

  // Валидация всей формы перед отправкой
  const validateForm = () => {
    const newErrors = {};


    const titleError = validateTitle(formData.title);
    if (titleError) newErrors.title = titleError;

    const genreError = validateGenre(formData.genre_id);
    if (genreError) newErrors.genre = genreError;

    const activeFromError = validateActiveFrom(formData.active_from);
    if (activeFromError) newErrors.active_from = activeFromError;

    const activeToError = validateActiveTo(formData.active_to, formData.active_from);
    if (activeToError) newErrors.active_to = activeToError;

    const contentError = validateContent(formData.content);
    if (contentError) newErrors.content = contentError;

    setErrors(newErrors);


    setTouched({
      title: true,
      genre: true,
      active_from: true,
      active_to: true,
      content: true
    });

    return Object.keys(newErrors).length === 0;
  };


  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const newArtist = {
      id: nextId,
      title: formData.title.trim(),
      genre_id: formData.genre_id,
      genre: formData.genre,
      content: formData.content,
      tags: tagsList.filter(tag => formData.tags.includes(tag.id)),
      active_from: parseInt(formData.active_from),
      active_to: formData.active_to ? parseInt(formData.active_to) : null,
      photo: photoPreview || '/images/default-artist.jpg',
      isFavorite: false,
      songs: [],
      albums: []
    };

    onAddArtist(newArtist);
    setNextId(prev => prev + 1);


    setFormData({
      title: '',
      genre: '',
      genre_id: '',
      content: '',
      tags: [],
      active_from: '',
      active_to: '',
      photo: null
    });
    setPhotoPreview(null);
    setShowForm(false);
    setErrors({});
    setTouched({});
  };


  const getFieldClass = (fieldName) => {
    if (touched[fieldName] && errors[fieldName]) {
      return 'error';
    }
    return '';
  };

  return (
    <div className="add-artist-form-container">
      {!showForm ? (
        <button
          className="add-artist-btn"
          onClick={() => setShowForm(true)}
        >
          ➕ Добавить исполнителя
        </button>
      ) : (
        <div className="artist-form-modal">
          <div className="artist-form-card">
            <h2>Добавление исполнителя</h2>

            <form onSubmit={handleSubmit} className="artist-form">
              <div className="form-group">
                <label>Имя исполнителя *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Введите имя исполнителя"
                  className={getFieldClass('title')}
                />
                {touched.title && errors.title && <span className="error-text">{errors.title}</span>}
                <small>Введите полное имя исполнителя или группы</small>
              </div>

              {/* Поле Жанр */}
              <div className="form-group">
                <label>Жанр *</label>
                <select
                  name="genre_id"
                  value={formData.genre_id}
                  onChange={handleGenreChange}
                  className={getFieldClass('genre')}
                >
                  <option value="">Выберите жанр</option>
                  {genres.map(genre => (
                    <option key={genre.id} value={genre.id}>
                      {genre.title}
                    </option>
                  ))}
                </select>
                {touched.genre && errors.genre && <span className="error-text">{errors.genre}</span>}
                <small>Выберите основной жанр музыки</small>
              </div>


              <div className="form-row">
                <div className="form-group">
                  <label>Активен с *</label>
                  <input
                    type="number"
                    name="active_from"
                    value={formData.active_from}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="например: 2000"
                    min="1900"
                    max="2026"
                    className={getFieldClass('active_from')}
                  />
                  {touched.active_from && errors.active_from && (
                    <span className="error-text">{errors.active_from}</span>
                  )}
                  <small>Год начала карьеры (от 1900 до 2026)</small>
                </div>

                <div className="form-group">
                  <label>Активен по</label>
                  <input
                    type="number"
                    name="active_to"
                    value={formData.active_to}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="например: 2020"
                    min="1900"
                    max="2026"
                    className={getFieldClass('active_to')}
                  />
                  {touched.active_to && errors.active_to && (
                    <span className="error-text">{errors.active_to}</span>
                  )}
                  <small>Год окончания карьеры (если активен - оставьте пустым)</small>
                </div>
              </div>


              <div className="form-group">
                <label>Теги</label>
                <div className="tags-checkboxes">
                  {tagsList.map(tag => (
                    <label key={tag.id} className="tag-checkbox">
                      <input
                        type="checkbox"
                        name="tags"
                        value={tag.id}
                        checked={formData.tags.includes(tag.id)}
                        onChange={handleChange}
                      />
                      {tag.tag}
                    </label>
                  ))}
                </div>
                <small>Выберите теги для категоризации (можно несколько)</small>
              </div>

              {/* Поле Описание */}
              <div className="form-group">
                <label>Описание</label>
                <textarea
                  name="content"
                  value={formData.content}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Расскажите об исполнителе..."
                  rows="6"
                  className={getFieldClass('content')}
                />
                {touched.content && errors.content && <span className="error-text">{errors.content}</span>}
                <small>Краткая биография и творческий путь</small>
              </div>


              <div className="form-group">
                <label>Фото</label>
                <input
                  type="file"
                  name="photo"
                  onChange={handleChange}
                  accept="image/*"
                />
                {photoPreview && (
                  <div className="photo-preview">
                    <img src={photoPreview} alt="Предпросмотр" />
                  </div>
                )}
                <small>Загрузите фото исполнителя</small>
              </div>


              <div className="form-buttons">
                <button type="submit" className="submit-btn">
                  Добавить исполнителя
                </button>
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => {
                    setShowForm(false);
                    setErrors({});
                    setTouched({});
                  }}
                >
                  Отмена
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AddArtistForm;