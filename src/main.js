import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import { getImagesByQuery } from './js/pixabay-api';
import {
  clearGallery,
  replaceGallery,
  showLoader,
  hideLoader,
} from './js/render-functions';

const form = document.querySelector('.form');

form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const query = data.get('search-text').trim();
  if (query === '') {
    return;
  }
  showLoader();
  getImagesByQuery(query)
    .then(response => {
      if (response.hits.length === 0) {
        clearGallery();
        iziToast.show({
          color: 'red',
          progressBarColor: 'rgb(4, 173, 235)',
          position: 'topRight',
          message:
            'Sorry, there are no images matching your search query. Please try again!',
        });
        return;
      }
      replaceGallery(response.hits);
    })
    .catch(error => {
      iziToast.show({
        color: 'yellow',
        position: 'topRight',
        message: 'Error! Please try again',
      });
    })
    .finally(() => {
      hideLoader();
    });
});
