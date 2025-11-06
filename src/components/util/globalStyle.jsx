
import { useContext } from 'react';
import { createGlobalStyle } from 'styled-components';
import ThemeContext from '.';


const Style = createGlobalStyle`
  body {background-color: ${({ isDarkMode }) => isDarkMode ? 'white' : 'black'};}
  #menu {
    background-color: ${({ isDarkMode }) => isDarkMode ? 'white' : 'black'};
    color: ${({ isDarkMode }) => isDarkMode ? 'black' : 'white'};}
  `;
  
const GlobalStyle = () => {
    const {theme} = useContext(ThemeContext);
  return <Style isDarkMode={theme ==='light'}/>
  
}

export default GlobalStyle
