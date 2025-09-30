import DataSource from '../../data/DataSource.js';
import { template } from '../templates/templates.js';
import { URLHome } from '../../routes/url-parser.js';

export const getData = () => {
  DataSource.getData()
    .then((response) => {
      if (!response.ok) {
        throw new Error('Gagal memuat gambar dari API.');
      }
      return response;
    })
    .then((response) => response.json())
    .then((response) => {
      const items = response.restaurants;
      items.forEach((data) => {
        template(data);
      });
    })
    .catch((error) => {
      alert(error.message);
    });
  URLHome();
};

export const elementHome = () => {
  const home = document.querySelector('#home');
  home.addEventListener('click', () => {
    const main = document.querySelector('main');
    if (main.querySelector('style')) {
      main.querySelector('style').remove();
    }
    main.innerHTML = `
    <h4>Our Restaurant Branc</h4>
    <article id="content"></article>
    `;
  });
};

elementHome();
