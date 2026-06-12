import { tags } from '../data/tags';




function Sidebar({ selectedTag, onTagChange }) {
  return (
    <aside className="left-chapters">
      <ul id="leftchapters">
        {tags.map(tag => (
          <li
            key={tag.id}
            className={selectedTag === tag.slug ? 'selected' : ''}
          >
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                onTagChange(tag.slug);
              }}
            >
              {tag.tag} 
            </a>
          </li>
        ))}
      </ul>

     
    </aside>
  );
}

export default Sidebar;