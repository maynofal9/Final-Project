import { NavLink } from 'react-router-dom';
import "./Nav.css"
import { useTheme } from '../ThemeContext';
import { useState } from 'react';
import { FaBars, FaMoon } from 'react-icons/fa';
import { IoSunnyOutline } from 'react-icons/io5';

function NavBar({logo, items}) {
  const { isDarkMode, toggleTheme } = useTheme();
const[menu,setMenu]=useState(false)
const show=()=>{
  setMenu(!menu)

}
  const scrollToRef = (ref) => {
    if (ref && ref.current) {
      const elementPosition = ref.current.offsetTop;
      window.scrollTo({
        top: elementPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className={`nav ${isDarkMode ? "dark" : ""}`}>
      <h2>{logo}</h2>
      <ul className={` ${menu ? "show" : ""} `} >
        {items.map((i, index) => (
          <li key={index}>
            <NavLink
              onClick={() => scrollToRef(i.ref)}
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              {i.content}
            </NavLink>
          </li>
        ))}
      </ul>
      <div className='button'>
      <button onClick={toggleTheme} className={`${isDarkMode ? 'lightmode' : 'darkmode'}`} >
        <div className="moon"><FaMoon className='i' /></div>
        <div className="sun"><IoSunnyOutline className='i'/></div>
      </button>
      <button className={` menu ${isDarkMode ? 'lightmode' : 'darkmode'}`} onClick={show}><FaBars /></button>
    </div></div>
  );
}

export default NavBar;