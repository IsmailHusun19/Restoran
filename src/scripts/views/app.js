import { search } from './pages/search.js';
import { getData } from './pages/home.js';
import { getDataFavorit } from './pages/favorit.js';
import Footer from '../component/footer.js';

export const app = () => {
  const BtnMenu = () => {
    const btn = document.getElementById('btnMenu');
    btn.addEventListener('click', () => {
      document.querySelector('ul').classList.toggle('active');
      document
        .getElementsByClassName('fa-bars')[0]
        .classList.toggle('fa-bars-staggered');
    });
  };
  BtnMenu();

  const navbar = () => {
    const ElementNavbar = document.getElementsByClassName('nav-bar')[0];
    window.addEventListener('scroll', () => {
      if (window.scrollY === 0) {
        ElementNavbar.style.backgroundColor = 'transparent';
      } else {
        ElementNavbar.style.backgroundColor = 'rgba(0, 0, 0)';
      }
    });
  };
  navbar();

  const elementHome = () => {
    const home = document.querySelector('#home');
    home.addEventListener('click', () => {
      document.querySelector('ul').classList.remove('active');
      document
        .getElementsByClassName('fa-bars')[0]
        .classList.remove('fa-bars-staggered');
      getData();
      search();
      getDataFavorit();
    });
  };
  elementHome();

  const elementFavorit = () => {
    const home = document.querySelector('#favorit');
    home.addEventListener('click', () => {
      document.querySelector('ul').classList.remove('active');
      document
        .getElementsByClassName('fa-bars')[0]
        .classList.remove('fa-bars-staggered');
    });
  };

  elementFavorit();
};
