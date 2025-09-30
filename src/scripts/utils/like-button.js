import FavoriteRestoran from '../data/favorite-restoran.js';

const putData = (data) => {
  const restoran = {
    id: data.id,
    name: data.name,
    pictureId: data.pictureId,
    rating: data.rating,
    city: data.city,
    description: data.description,
  };
  FavoriteRestoran.putData(restoran);
};

const getDataAll = async (data) => {
  const getDataAllRestoran = await FavoriteRestoran.getAllData();
  getDataAllRestoran.forEach((dataId) => {
    if (dataId.id === data.id) {
      const btn = document.querySelector('#btnLike');
      btn.querySelector('i').style.color = 'goldenrod';
    } else if (dataId.id !== data.id) {
      const btn = document.querySelector('#btnLike');
      btn.querySelector('i').style.color = '#E4D8DC';
    }
  });
};

const deleteOrPut = async (data) => {
  const dataId = await FavoriteRestoran.getData(data.id);
  if (dataId) {
    FavoriteRestoran.deleteData(dataId.id);
    const btn = document.querySelector('#btnLike');
    btn.querySelector('i').style.color = '#E4D8DC';
  } else {
    putData(data);
  }
};

export { deleteOrPut, getDataAll };
