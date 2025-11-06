
import Header from './components/Header/Header';
import Navbar from './components/Navbar/Navbar';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

import { ThemeProvider } from './components/util/context';
import Products from './components/Products';
import TopProducts from './components/TopProducts';
import Banner from './components/Banner';
import Subscribe from './components/Subscribe';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import React from 'react';
import AOS from 'aos';


const App = () => { 

  React.useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 800,
      easing: "ease-in-sine",
      delay: 100,
    });
    AOS.refresh();
  }, []);
  return (
    <div className="bg-white dark:bg-gray-900 dark:text-white duration-200">
      <ThemeProvider>
        <Navbar  />
        <Header />
        <Products />
        <TopProducts />
        <Banner />
        <Subscribe />
        <Testimonials />
        <Footer />
      </ThemeProvider>
      
    </div>
  );
};
export default App;