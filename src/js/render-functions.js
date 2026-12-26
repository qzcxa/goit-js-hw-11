import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

const gallery = document.querySelector('.gallery');
const loader = document.querySelector('.loader');
const lightbox = GLightbox({ selector: '.gallery-link',  loop: true });

export function appendToGallery(images) {
  gallery.insertAdjacentHTML('beforeend', buildMarkup(images));
  lightbox.reload();
}
export function replaceGallery(images) {
  gallery.innerHTML = buildMarkup(images);
  lightbox.reload();
}

export function buildMarkup(images) {
  return images
    .map(
      image => ` <li class="gallery-item">
  <a href="${image.largeImageURL}" class="gallery-link" data-description="${image.tags}">
    <img src="${image.webformatURL}" alt="${image.tags}" />
  </a>
  <ul class="info">
    <li>Likes ${image.likes}</li>
    <li>Views ${image.views}</li>
    <li>Comments ${image.comments}</li>
    <li>Downloads ${image.downloads}</li>
  </ul>
</li> `
    )
    .join('');
}

export function clearGallery() {
  gallery.innerHTML = '';
}
export function showLoader() {
  loader.classList.add('is-open');
}
export function hideLoader() {
  loader.classList.remove('is-open');
}
