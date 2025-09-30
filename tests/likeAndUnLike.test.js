import FavoriteRestoran from '../src/scripts/data/favorite-restoran.js';
import { deleteOrPut, getDataAll } from '../src/scripts/utils/like-button.js';

// Mocking FavoriteRestoran untuk pengujian
jest.mock('../src/scripts/data/favorite-restoran.js');

describe('Integration Test', () => {
  // Membuat "fixture" elemen tombol dan ikon sebelum setiap pengujian
  beforeEach(() => {
    const button = document.createElement('button');
    button.id = 'btnLike';
    const icon = document.createElement('i');
    icon.className = 'fa-solid fa-heart';
    button.appendChild(icon);

    document.body.appendChild(button);
  });
  // Menghapus "fixture" elemen setelah setiap pengujian
  afterEach(() => {
    const button = document.querySelector('#btnLike');
    button.remove();
  });

  it('Fungsi deleteOrPut seharusnya memanggil putData jika data belum ada', async () => {
    // Mock FavoriteRestoran.getData untuk mengembalikan null
    FavoriteRestoran.getData.mockResolvedValue();

    const data = { id: '1', name: 'Resto 1' };
    await deleteOrPut(data);

    expect(FavoriteRestoran.putData).toHaveBeenCalledWith(data);
  });

  it('Fungsi deleteOrPut seharusnya memanggil deleteData jika data sudah ada', async () => {
    // Mock FavoriteRestoran.getData untuk mengembalikan data
    FavoriteRestoran.getData.mockResolvedValue({ id: '1', name: 'Resto 1' });

    const data = { id: '1', name: 'Resto 1' };
    await deleteOrPut(data);

    expect(FavoriteRestoran.deleteData).toHaveBeenCalledWith(data.id);
  });

  it('Fungsi getDataAll seharusnya mengubah warna tombol "Menyukai" menjadi goldenrod jika data ditemukan', async () => {
    // Mock FavoriteRestoran.getAllData untuk mengembalikan data yang sesuai
    FavoriteRestoran.getAllData.mockResolvedValue([{ id: '1', name: 'Resto 1' }]);

    const data = { id: '1', name: 'Resto 1' };

    await getDataAll(data);

    // Periksa elemen-elemen dalam "fixture"
    const icon = document.querySelector('#btnLike i');
    expect(icon.style.color).toBe('goldenrod');
  });

  it('Fungsi getDataAll seharusnya mengubah warna tombol "Menyukai" menjadi #E4D8DC jika data tidak ditemukan', async () => {
    // Mock FavoriteRestoran.getAllData untuk mengembalikan data yang tidak sesuai
    FavoriteRestoran.getAllData.mockResolvedValue([{ id: '2', name: 'Resto 2' }]);

    const data = { id: '1', name: 'Resto 1' };

    await getDataAll(data);

    // Periksa elemen-elemen dalam "fixture"
    const icon = document.querySelector('#btnLike i');
    expect(icon.style.color).toBe('rgb(228, 216, 220)');
  });
});
