import { template } from '../templates/templates.js';
import { URLFavorit } from '../../routes/url-parser.js';
import FavoriteRestoran from '../../data/favorite-restoran.js';
import { elementHome } from './home.js';

export const getDataFavorit = () => {
  elementHome();
  const favoritBtn = document.querySelector('#favorit');
  favoritBtn.addEventListener('click', async () => {
    const dataLike = await FavoriteRestoran.getAllData();
    const main = document.querySelector('main');
    const box = document.querySelector('.box');
    box.innerHTML = '';
    main.innerHTML = `
    <style>
    header {
      width: 100%;
      height: max-content;
      background-image: none;
    }

    .box {
      height: 0vh;
    }

    main{
      min-height: 100vh;
    }
    </style>
    <h4 style="padding-top: 50px;">Favorit</h4>
    <article id="content"></article>
    `;
    dataLike.forEach((data) => {
      template(data);
      URLFavorit();
    });
  });
};
