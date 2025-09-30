import API_ENDPOINT from '../globals/api-endpoint.js';

class DataSource extends HTMLElement {
  static getData() {
    return fetch(`${API_ENDPOINT.LIST}`);
  }

  static search(input) {
    return fetch(`${API_ENDPOINT.SEARCH}${input}`);
  }

  static detail(id) {
    return fetch(`${API_ENDPOINT.DETAIL}${id}`);
  }

  static review(data) {
    return fetch(`${API_ENDPOINT.REVIEW}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
  }
}

export default DataSource;
