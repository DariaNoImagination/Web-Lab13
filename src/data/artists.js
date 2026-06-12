import { tags } from './tags';

export const initialArtists = [
  {
    id: 1,
    title: 'Taylor Swift',
    genre_id: 1,
    active_from: 2006,
    active_to: null,
    photo: '/media/TaylorSwift.jpg',
    content: 'Американская певица и автор песен. Начала карьеру в кантри-музыке, затем перешла в поп. Известна своими текстами о личном опыте.',
    genre: 'Поп',
    tags: [2, 3],
    isFavorite: false,
    songs: [
      { id: 1, title: 'Shake It Off', year: 2014, album: '1989', genre: 'Поп' },
      { id: 2, title: 'Anti-Hero', year: 2022, album: 'Midnights', genre: 'Поп' },
    ],
    albums: [
      { id: 1, title: '1989', year: 2014, genre: 'Поп', songs_count: 16 },
      { id: 2, title: 'Midnights', year: 2022, genre: 'Поп', songs_count: 13 },
    ]
  },
  {
    id: 2,
    title: 'Billie Eilish',
    genre_id: 1,
    active_from: 2015,
    active_to: null,
    photo: '/media/BillieEilish.jpg',
    content: 'Американская певица. Отличается уникальным стилем и необычным тембром голоса. Записывает песни вместе со своим братом Финнеасом, который является её продюсером',
    genre: 'Поп',
    tags: [2, 3],
    isFavorite: false,
    songs: [
      { id: 4, title: 'Bad Guy', year: 2019, album: 'When We All Fall Asleep, Where Do We Go?', genre: 'Поп' },
      { id: 6, title: 'Happier Than Ever', year: 2021, album: 'Happier Than Ever', genre: 'Поп' }
    ],
    albums: [
      { id: 4, title: 'When We All Fall Asleep, Where Do We Go?', year: 2019, genre: 'Поп', songs_count: 14 },
      { id: 5, title: 'Happier Than Ever', year: 2021, genre: 'Поп', songs_count: 16 }
    ]
  },
  {
    id: 3,
    title: 'Madonna',
    genre_id: 1,
    active_from: 1982,
    active_to: null,
    photo: '/media/Madonna.jpg',
    content: 'Американская певица, танцовщица и актриса. Одна из самых влиятельных фигур в поп-культуре. Постоянно экспериментирует со своим образом и музыкой.',
    genre: 'Поп',
    tags: [2, 3],
    isFavorite: false,
    songs: [
      { id: 7, title: 'La Isla Bonita', year: 1987, album: 'True Blue', genre: 'Поп' },
    ],
    albums: [
      { id: 6, title: 'True Blue', year: 1986, genre: 'Поп', songs_count: 9 },
    ]
  },
  {
    id: 4,
    title: 'Imagine Dragons',
    genre_id: 2,
    active_from: 2008,
    active_to: null,
    photo: '/media/ImagineDragons.jpg',
    content: 'Американская рок-группа, сформированная в Лас-Вегасе.. Их музыка сочетает элементы рока, попа и электроники.',
    genre: 'Рок',
    tags: [1, 4],
    isFavorite: false,
    songs: [
      { id: 10, title: 'Radioactive', year: 2012, album: 'Night Visions', genre: 'Рок' },
      { id: 11, title: 'Believer', year: 2017, album: 'Evolve', genre: 'Рок' },
    ],
    albums: [
      { id: 8, title: 'Night Visions', year: 2012, genre: 'Рок', songs_count: 11 },
      { id: 9, title: 'Evolve', year: 2017, genre: 'Рок', songs_count: 11 }
    ]
  },
  {
    id: 5,
    title: 'Ariana Grande',
    genre_id: 1,
    active_from: 2008,
    active_to: null,
    photo: '/media/ArianaGrande.jpg',
    content: 'Американская певица и актриса.Начинала карьеру на телевидении, затем стала успешной поп-исполнительницей. Обладает широким вокальным диапазоном.',
    genre: 'Поп',
    tags: [2, 3],
    isFavorite: false,
    songs: [
      { id: 13, title: '7 Rings', year: 2019, album: 'Thank U, Next', genre: 'Поп' },
      { id: 14, title: 'We cant be friends', year: 2024, album: 'eternal sunshine', genre: 'Поп' },
    ],
    albums: [
      { id: 10, title: 'Thank U, Next', year: 2019, genre: 'Поп', songs_count: 12 },
      { id: 11, title: 'eternal sunshine', year: 2024, genre: 'Поп', songs_count: 13 }
    ]
  },
  {
    id: 6,
    title: 'The Weeknd',
    genre_id: 3,
    active_from: 2010,
    active_to: null,
    photo: '/media/TheWeeknd.jpg',
    content: 'Канадский певец и автор песен. Его музыка сочетает элементы R&B, попа и синти-попа.',
    genre: 'R&B',
    tags: [1, 3],
    isFavorite: false,
    songs: [
      { id: 16, title: 'Blinding Lights', year: 2019, album: 'After Hours', genre: 'Синти-поп' },
      { id: 17, title: 'Save Your Tears', year: 2020, album: 'After Hours', genre: 'Синти-поп' }
    ],
    albums: [
      { id: 12, title: 'After Hours', year: 2020, genre: 'R&B', songs_count: 14 },
      { id: 13, title: 'Dawn FM', year: 2022, genre: 'R&B', songs_count: 16 }
    ]
  },
  {
    id: 7,
    title: 'BTS',
    genre_id: 1,
    active_from: 2013,
    active_to: null,
    photo: '/media/BTS.jpg',
    content: 'Южнокорейская группа. Известны своими энергичными выступлениями,текстами и разнообразием жанров.',
    genre: 'Поп',
    tags: [1, 4],
    isFavorite: false,
    songs: [
      { id: 18, title: 'Black Swan', year: 2020, album: 'Map of the Soul: 7', genre: 'Поп' },
      { id: 20, title: 'Dynamite', year: 2020, album: 'BE', genre: 'Поп' }
    ],
    albums: [
      { id: 14, title: 'Map of the Soul: 7', year: 2020, genre: 'Поп', songs_count: 20 },
      { id: 15, title: 'BE', year: 2020, genre: 'Поп', songs_count: 8 }
    ]
  },
  {
    id: 8,
    title: 'Coldplay',
    genre_id: 2,
    active_from: 1996,
    active_to: null,
    photo: '/media/Coldplay.jpg',
    content: 'Британская рок-группа, образованная в Лондоне.Их музыка отличается мелодичностью и атмосферным звучанием. Группа известна своими масштабными шоу.',
    genre: 'Рок',
    tags: [1, 4],
    isFavorite: false,
    songs: [
      { id: 21, title: 'The Scientist', year: 2002, album: 'A Rush of Blood to the Head', genre: 'Рок' },
      { id: 22, title: 'Viva la Vida', year: 2008, album: 'Viva la Vida', genre: 'Рок' }
    ],
    albums: [
      { id: 16, title: 'A Rush of Blood to the Head', year: 2002, genre: 'Рок', songs_count: 11 },
      { id: 17, title: 'Viva la Vida', year: 2008, genre: 'Рок', songs_count: 10 }
    ]
  },
  {
    id: 9,
    title: 'Bruno Mars',
    genre_id: 1,
    active_from: 2004,
    active_to: null,
    photo: '/media/BrunoMars.jpg',
    content: '\'Американский певец, автор песен и продюсер. Его творчество сочетает элементы попа, фанка и соула.',
    genre: 'Поп',
    tags: [1, 3],
    isFavorite: false,
    songs: [
      { id: 23, title: '24K Magic', year: 2016, album: '24K Magic', genre: 'Поп' },
      { id: 24, title: 'Treasure', year: 2012, album: 'Unorthodox Jukebox', genre: 'Поп' }
    ],
    albums: [
      { id: 18, title: '24K Magic', year: 2016, genre: 'Поп', songs_count: 9 },
      { id: 19, title: 'Unorthodox Jukebox', year: 2012, genre: 'Поп', songs_count: 10 }
    ]
  },
  {
    id: 10,
    title: 'Lady Gaga',
    genre_id: 1,
    active_from: 2005,
    active_to: null,
    photo: '/media/LadyGaga.jpg',
    content: 'Американская певица и актриса. Известна своим эксцентричным стилем.Известна своим эксцентричным стилем и вокальными данными. Также снимается в кино и занимается благотворительностью.',
    genre: 'Поп',
    tags: [2, 3],
    isFavorite: false,
    songs: [
      { id: 25, title: 'Bad Romance', year: 2009, album: 'The Fame', genre: 'Поп' },
      { id: 26, title: 'Shallow', year: 2018, album: 'A Star Is Born', genre: 'Поп' }
    ],
    albums: [
      { id: 20, title: 'The Fame', year: 2008, genre: 'Поп', songs_count: 14 },
      { id: 21, title: 'A Star Is Born', year: 2018, genre: 'Поп', songs_count: 34 }
    ]
  }
];