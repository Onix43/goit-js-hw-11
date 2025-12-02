import { getImageByQuery } from './js/pixabay-api';
import { createGallery } from './js/render-functions';
import { clearGallery } from './js/render-functions';
import { showLoader } from './js/render-functions';
import { hideLoader } from './js/render-functions';
import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';

const form = document.querySelector('.form');

form.addEventListener('submit', e => {
  e.preventDefault();

  const search = form.elements['search-text'].value.trim();

  if (search === '') {
    iziToast.show({
      message: 'Please enter a search query!',
      backgroundColor: `#EF4040`,
      messageColor: `#ffffff`,
      position: `topRight`,
      maxWidth: `432px`,
    });
    return;
  }

  clearGallery();
  showLoader();

  getImageByQuery(search)
    .then(data => {
      hideLoader();
      if (!data || data.length === 0) {
        iziToast.show({
          message:
            ' Sorry, there are no images matching your search query. Please try again!',
          backgroundColor: `#EF4040`,
          messageColor: `#ffffff`,
          position: `topRight`,
          maxWidth: `432px`,
        });
        return;
      }
      createGallery(data);
    })
    .catch(err => {
      hideLoader();
      console.log(err);
    });
});
