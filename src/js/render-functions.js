import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

const gallery = document.querySelector('.gallery');
const loader = document.querySelector('.loader');
const lightbox = GLightbox({ selector: '.gallery-link',  loop: true });

export function createGallery(images) {
  const markup = images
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
  gallery.insertAdjacentHTML('beforeend', markup);
  lightbox.reload();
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
