import {  createContext, useState } from "react";
import GlobalStyle from "./globalStyle";
import PropTypes from 'prop-types';
import ThemeContext from ".";

export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState('light')
    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light')
    }
    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            <GlobalStyle />
            {children}
        </ThemeContext.Provider>
    )
    
}

ThemeProvider.propTypes = {
    children: PropTypes.node.isRequired, 
};