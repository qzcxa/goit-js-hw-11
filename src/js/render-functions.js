import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

const gallery = document.querySelector('.gallery');
const loader = document.querySelector('.loader');
const lightbox = GLightbox({ selector: '.gallery-link', loop: true });

function buildMarkup(images) {
  return images
    .map(
      image => `<li class="gallery-item">
  <a href="${image.largeImageURL}" class="gallery-link" data-description="${image.tags}">
    <img src="${image.webformatURL}" alt="${image.tags}" />
  </a>
  <ul class="info">
    <li>Likes ${image.likes}</li>
    <li>Views ${image.views}</li>
    <li>Comments ${image.comments}</li>
    <li>Downloads ${image.downloads}</li>
  </ul>
</li>`
    )
    .join('');
}

function appendToGallery(images) {
  gallery.insertAdjacentHTML('beforeend', buildMarkup(images));
  lightbox.reload();
}

function replaceGallery(images) {
  gallery.innerHTML = buildMarkup(images);
  lightbox.reload();
}

function clearGallery() {
  gallery.innerHTML = '';
}

function showLoader() {
  loader.classList.add('is-open');
}

function hideLoader() {
  loader.classList.remove('is-open');
}

export {
  appendToGallery,
  replaceGallery,
  buildMarkup,
  clearGallery,
  showLoader,
  hideLoader,
};
