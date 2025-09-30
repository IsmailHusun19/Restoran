/* for async await transpile */
import './vendor';
import '../styles/main.css';
import main from './views/main.js';
import './component/footer.js';
import swRegister from './utils/sw-register.js';

document.addEventListener('DOMContentLoaded', main);

window.addEventListener('load', async () => {
  await swRegister();
});
