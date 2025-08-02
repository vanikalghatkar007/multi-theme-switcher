import { useContext } from 'react';
import { ThemeContext, type Theme } from '../theme/ThemeContext';
import { Link } from 'react-router-dom';

export const Header = () => {
  const { theme, setTheme } = useContext(ThemeContext);

  const handleThemeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setTheme(e.target.value as Theme);
  };

  return (
<header
  className={`fixed top-0 left-0 right-0 flex items-center justify-between px-6 py-4 shadow-md z-50 transition-all duration-500 ${
    theme === 'theme2'
      ? 'bg-gray-900 text-white'
      : theme === 'theme3'
      ? 'bg-blue-100 text-gray-800'
      : 'bg-white text-black'
  }`}
>
      <div className='text-xl font-bold'>MultiThemeApp</div>
      <nav className='space-x-4'>
        <Link to='/'>Home</Link>
        <Link to='/about'>About</Link>
        <Link to='/contact'>Contact</Link>
        <select value={theme} onChange={handleThemeChange} className='ml-4 p-1 rounded'>
          <option value='theme1'>Theme 1</option>
          <option value='theme2'>Theme 2</option>
          <option value='theme3'>Theme 3</option>
        </select>
      </nav>
    </header>
  );
};
