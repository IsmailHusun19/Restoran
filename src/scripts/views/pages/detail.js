import API_ENDPOINT from '../../globals/api-endpoint.js';
import DataSource from '../../data/DataSource.js';
import { URLDetail } from '../../routes/url-parser.js';
import { deleteOrPut, getDataAll } from '../../utils/like-button.js';
import { elementHome } from './home.js';

const detail = (id) => {
  const box = document.querySelector('.box');
  box.innerHTML = '';
  URLDetail();
  window.scrollTo(0, 0);
  DataSource.detail(id)
    .then((response) => response.json())
    .then((response) => {
      const data = response.restaurant;
      const main = document.querySelector('main');
      main.innerHTML = `
      <style>
      header {
        width: 100%;
        height: max-content;
        background-image: none;
      }
      
      .nav-bar {
        background-color: rgb(16, 16, 16);
        }
      
        main {
          padding: 50px 0;
        }
      
      article {
        display: block;
        width: 100%;
      }
      .box {
        height: 0vh;
      }
      
      .rating-and-like {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      
      .rating-and-like button{
        background-color: transparent;
        border: none;
        outline: none;
        cursor: pointer;
      }
      
      .rating-and-like button i {
        font-size: 30px;
        color: #E4D8DC;
        border: 2px solid goldenrod;
        border-radius: 50%;
        height: 45px;
        width: 45px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      
      .container-detail {
        width: 100%;
        max-width: 1280px;
        margin: 0px auto;
      
      }
      
      .detail {
        gap: 30px;
        display: flex;
        align-items: center;
      }
      
      .detail .image-detail {
        width: 50%;
      }
      
      .detail .image-detail img {
        width: 100%;
      }
      
      .detail .detail-informasi {
        width: 50%;
        display: flex;
        flex-direction: column;
      }
      
      .detail .detail-informasi h1 {
        margin-bottom: 5px;
        font-size: 25px;
        color: goldenrod;
      }
      
      .detail .detail-informasi p {
        margin: 5px 0;
      }

      .detail .detail-informasi p:nth-child(5) {
        margin: -2px 0;
        color: rgba(245, 245, 245, 0.7);
      }
      
      .detail .detail-informasi p span {
        font-weight: 600;
      }
      
      .menu {
        display: flex;
        justify-content: center;
        margin-top: 20px;
        gap: 30px;
      }
      
      .menu-makanan, .menu-minuman {
        text-align: center;
        width: 50%;
      }
      
      .menu h2 {
        color: goldenrod;
      }
      
      .menu-makanan h2, .menu-minuman h2 {
        font-size: 21px;
      }
      
      .menu-makanan p, .menu-minuman p{
        margin: 10px 0;
        box-shadow: 0 0 5px black;
        min-height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 10px;
        border-radius: 3px;
      }
      
      .h2-review {
        color: goldenrod;
        margin-bottom: 10px;
      }
      
      
      .container-review {
        display: grid;
        width: 100%;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
      }
      
      
      .review {
        width: 100%;
        box-shadow: 0 0 5px black;
        padding: 10px;
        border-radius: 5px;
        height: max-content;
      }
      
      .review h3 {
        display: flex;
        align-items: center;
        gap: 7px;
      
      }
      
      .review h3 i {
        font-size: 30px;
        padding: 5px;
        border-radius: 50%;
        width: 45px;
        height: 45px;
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: rgb(134, 134, 134);
      }
      
      .review h3 {
        font-size: 18px;
        margin-bottom: 10px;
        margin-top: 10px;
        font-weight: 600;
      }
      
      .review p {
        margin-top: 10px;
      }
      .review p.tahun {
        font-weight: bold;
        text-align: right;
      }

      article form {
        width: 100%;
        margin-top: 50px;
      }
      
      article form .form h5 {
        font-size: 19px;
        font-weight: 600;
      
      }
      
      article form .form {
        width: 100%;
        display: flex;
        align-items: center;
        gap: 10px;
        margin: 10px 0;
      }
      article form .form input{
        font-weight: bold;
        height: 45px;
      }
      
      article form .form input, article form .form textarea  {
        width: 100%;
        height: 45px;
        padding: 5px;
        border: none;
        outline: none;
        background-color: transparent;
        color: whitesmoke;
        font-size: 16px;
        border-bottom: 1px solid whitesmoke;
        border-radius: 5px;
      }
      
      article form .btnReview {
        width: 100%;
        text-align: right;
        margin-top: 15px;
      }
      
      article form .btnReview button {
        width: 30%;
        max-width: 180px;
        border-radius: 5px;
        cursor: pointer;
        background-color: goldenrod;
        color: #202020;
        font-weight: 600;
        border: none;
        outline: none;
        height: 45px;
        font-size: 18px;
      }

      article form .btnReview button:hover {
        background-color: rgb(193, 144, 18);
      }
      
      /* Responsif */
      @media screen and (max-width: 1050px) {
        .detail {
          flex-direction: column;
          align-items: flex-start;
        }
        
        .detail .image-detail, .detail .detail-informasi {
          width: 100%;
        }
        
        .detail .detail-informasi p {
          text-align: justify;
        }
      }
      
      @media screen and (max-width: 850px){
        .container-review {
          grid-template-columns: repeat(2, 1fr);
        }
        .menu {
          gap: 10px;
        }
      }
      
      @media screen and (max-width: 500px){
        .menu {
          flex-direction: column;
          gap: 10px;
        }
        .menu-makanan, .menu-minuman {
          width: 100%;
        }
        .container-review {
          grid-template-columns: repeat(1, 1fr);
        }
      }
      </style>
    
      <div class="rating-and-like">
        <h4><i class="fa-solid fa-star"> ${data.rating}</i></h4>
        <button id="btnLike"><i class="fa-solid fa-heart"></i></button>
      </div>
    <article id="content">
      <div class="container-detail">
          <div class="detail">
              <div class="image-detail"><img src="${API_ENDPOINT.IMAGE_MEDIUM}${data.pictureId}" alt="${data.name} Restaurant"></div>
              <div class="detail-informasi">
                  <h1 class="name">${data.name}</h1>
                  <p><span>Alamat : </span>${data.address}</p>
                  <p><span>Kota : </span>${data.city}</p>
                  <p><span>Desktipsi : </span></p>
                  <p>${data.description}</p>
              </div>
          </div>
          <div class="menu">
              <div class="menu-makanan">
                  <h2>Menu Makanan</h2>
              </div>
              <div class="menu-minuman">
                  <h2>Menu Minuman</h2>
              </div>
          </div>
          <h2 class="h2-review">Review</h2>
          <div class="container-review"></div>
          <form action="">
          <div class="form">
            <h5>Nama</h5>
            <input id="reviewNama" type="text" placeholder="Tulis nama anda">
          </div>
          <div class="form">
            <h5>Pesan</h5>
            <textarea id="reviewPesan" placeholder="Pesan" cols="30" rows="10"></textarea>
          </div>
          <div class="btnReview">
          <button type="button" id="btnReview" >Kirim</button>
          </div>
        </form>
      </div>
    </article>
      `;
      menuMakanan(data);
      menuMinuman(data);
      addReview(data);
      review(data);
      like(data);
    });
  const menuMakanan = (data) => {
    data.menus.foods.forEach((elements) => {
      elementMenu(elements, '.menu-makanan');
    });
  };

  const menuMinuman = (data) => {
    data.menus.drinks.forEach((elements) => {
      elementMenu(elements, '.menu-minuman');
    });
  };

  const elementMenu = (elements, elementMenus) => {
    const menu = document.querySelector(elementMenus);
    const pMenus = document.createElement('p');
    menu.appendChild(pMenus);
    pMenus.innerHTML = elements.name;
  };

  const addReview = (idReview) => {
    const btnReview = document.querySelector('#btnReview');
    const nama = document.getElementById('reviewNama');
    const pesan = document.getElementById('reviewPesan');
    btnReview.addEventListener('click', () => {
      if (nama.value === '' || pesan.value === '') {
        alert('Nama atau pesan tidak boleh kosong');
      } else {
        const dataAddReview = {
          id: idReview.id,
          name: nama.value,
          review: pesan.value,
        };
        DataSource.review(dataAddReview)
          .then((response) => response.json())
          .then((data) => {
            review(data);
            alert('Berhasil');
            nama.value = '';
            pesan.value = '';
          })
          .catch((error) => {
            console.error('Gagal melakukan POST request:', error);
          });
      }
    });
  };

  const review = (data) => {
    const elementReview = document.querySelector('.container-review');
    elementReview.innerHTML = '';
    data.customerReviews.forEach((elements) => {
      elementReview.innerHTML += `
        <div class="review">
          <h3><i class="fa-solid fa-user"></i> ${elements.name}</h3>
          <p>${elements.review}</p>
          <p class="tahun">${elements.date}</p>
        </div>
      `;
    });
  };

  const like = (data) => {
    getDataAll(data);
    const btn = document.querySelector('#btnLike');
    btn.addEventListener('click', () => {
      btn.querySelector('i').style.color = 'goldenrod';
      deleteOrPut(data);
    });
  };

  elementHome();
};

export default detail;
