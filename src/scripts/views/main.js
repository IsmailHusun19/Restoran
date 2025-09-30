import { search } from './pages/search.js';
import { getData } from './pages/home.js';
import { getDataFavorit } from './pages/favorit.js';
import { app } from './app.js';

const main = () => {
  getData();

  search();

  app();

  getDataFavorit();
};
export default main;
