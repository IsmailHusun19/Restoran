import CONFIG from './config';

const API_ENDPOINT = {
  LIST: `${CONFIG.BASE_URL}list`,
  IMAGE_LARGE: `${CONFIG.IMAGE}/large/`,
  IMAGE_MEDIUM: `${CONFIG.IMAGE}/medium/`,
  IMAGE_SMALL: `${CONFIG.IMAGE}/small/`,
  SEARCH: `${CONFIG.SEARCH}`,
  DETAIL: `${CONFIG.DETAIL}`,
  REVIEW: `${CONFIG.REVIEW}`,
};

export default API_ENDPOINT;
