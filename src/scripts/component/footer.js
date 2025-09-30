class Footer extends HTMLElement {
  constructor() {
    super();
    this._shadowDOM = this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    this._shadowDOM.innerHTML = `
      <style>
      footer {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        height: 50px;
        background-color: #101010;
      }

      </style>
      <footer>Copyright ©️ 2023 - Family Restaurant</footer>`;
  }
}

customElements.define('footer-footer', Footer);
