
export const tags = [
  { id: 1, tag: 'Мужчины', slug: 'man' },
  { id: 2, tag: 'Женщины', slug: 'woman' },
  { id: 3, tag: 'Сольные исполнители', slug: 'solo' },
  { id: 4, tag: 'Группы', slug: 'group' }
];


export const getTagById = (id) => tags.find(tag => tag.id === id);

export const getTagBySlug = (slug) => tags.find(tag => tag.slug === slug);