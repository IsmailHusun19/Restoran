import DataSource from '../../data/DataSource.js';
import { template, boxElement } from '../templates/templates.js';

export const search = () => {
  boxElement();
  document.querySelector('#search').addEventListener('click', () => {
    const input = document.querySelector('#input').value;
    if (input === '') {
      alert('Please enter the name of the restaurant first');
    } else {
      DataSource.search(input)
        .then((response) => response.json())
        .then((response) => {
          const items = response.restaurants;
          const article = document.querySelector('article');
          article.innerHTML = '';
          if (items.length === 0) {
            article.style.display = 'flex';
            article.innerHTML = '<h4 style="text-align: center; width : 100%; color: #E4D8DC; font-size: 17px;">Tidak ada data</h4>';
            return;
          }
          items.forEach((data) => {
            template(data);
          });
        });
    }
  });
};
