import API_ENDPOINT from '../../globals/api-endpoint.js';
import detail from '../pages/detail.js';

export const template = (data) => {
  const article = document.querySelector('article');
  const divBoxProduct = document.createElement('div');
  divBoxProduct.className = 'box-product';
  article.appendChild(divBoxProduct);
  divBoxProduct.innerHTML = `<div class="image"><img class="lazyload" data-src="${API_ENDPOINT.IMAGE_SMALL}${data.pictureId}" alt="${data.name} Restaurant"></div>`;
  const divDetail = document.createElement('div');
  divDetail.className = 'detail';
  divBoxProduct.appendChild(divDetail);
  const h51 = document.createElement('h5');
  h51.innerHTML = `<i class="fa-regular fa-star"></i>${data.rating}`;
  divDetail.appendChild(h51);
  const h5 = document.createElement('h5');
  divDetail.appendChild(h5);
  const nameButton = document.createElement('button');
  h5.appendChild(nameButton);
  nameButton.className = 'name';
  nameButton.innerHTML = data.name;
  nameButton.onclick = () => detail(data.id);
  const p = document.createElement('p');
  p.innerHTML = data.description;
  divDetail.appendChild(p);
  const divKota = document.createElement('div');
  divKota.className = 'box-product-kota';
  divKota.innerHTML = data.city;
  divBoxProduct.appendChild(divKota);
};

export const boxElement = () => {
  const box = document.querySelector('.box');
  box.innerHTML = `
  <h2>Welcome to<span>Family</span><span>Restaurant</span></h2>
  <p>Kami dengan bangga menghadirkan pengalaman kuliner istimewa yang memadukan rasa yang autentik dengan kreativitas dalam setiap hidangan. Nikmati suasana hangat kami sambil menjelajahi menu beragam kami yang disiapkan dengan cinta.</p>
  <div class="search">
    <input id="input" type="text" placeholder="Enter the name of the food">
    <button id="search">Search</button>
  </div>
  <div class="box2">
    <div class="box2-1">
      <i class="fa-solid fa-user"></i>
      <div class="box-2-2">
        <h3>8K+</h3>
        <p>Customers</p>
      </div>
    </div>
    <div class="box2-1">
      <i class="fa-solid fa-star"></i>
      <div class="box-2-2">
        <h3>6K+</h3>
        <p>Ratings</p>
      </div>
    </div>
    <div class="box2-1">
      <i class="fa-solid fa-truck"></i>
      <div class="box-2-2">
        <h3>4K+</h3>
        <p>Daliverys</p>
      </div>
    </div>
  </div>`;
};
