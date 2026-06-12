import './Header.css';

function Header() {
  const menuItems = [
    { title: 'Главная', path: '/' },
    { title: 'Исполнители', path: '/artists' },
    { title: 'Новости', path: '/news' },
    { title: 'Сообщества', path: '/communities' },
    { title: 'Каталог музыки', path: '/music' },
    { title: 'Рецензии', path: '/reviews' }
  ];

  return (
    <div className="header">
      <ul className="mainmenu">
        <li className="logo">
          <a href="/public">
            <div className="logo"></div>
          </a>
        </li>

        {menuItems.map((item, index) => (
          <li key={index}>
            <a href={item.path}>{item.title}</a>
          </li>

        ))}

        
      </ul>
      <div className="clear"></div>
    </div>
  );
}

export default Header;