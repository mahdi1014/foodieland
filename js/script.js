/* Foodieland – small page interactions (no libraries needed besides Bootstrap) */

// 1. Heart buttons: switch between liked and not liked
document.querySelectorAll('.like-btn').forEach(function (button) {
  button.addEventListener('click', function () {
    const liked = button.classList.toggle('is-liked');
    button.setAttribute('aria-pressed', liked);
  });
});

// 2. Forms: check the fields, then show a message.
//    There is no server in this project, so nothing is actually sent.
document.querySelectorAll('form[data-success]').forEach(function (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const note = form.querySelector('.form-note');

    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      note.textContent = form.dataset.error;
      form.querySelector(':invalid').focus();
      return;
    }

    form.reset();
    form.classList.remove('was-validated');
    note.textContent = form.dataset.success;
  });
});

// 3. Blog search: hide the articles that do not match the typed text
const searchForm = document.querySelector('#blog-search');
if (searchForm) {
  const input = searchForm.querySelector('input');
  const note = searchForm.querySelector('.form-note');

  const filterArticles = function () {
    const text = input.value.trim().toLowerCase();
    let found = 0;

    document.querySelectorAll('.blog-item').forEach(function (item) {
      const match = item.textContent.toLowerCase().includes(text);
      item.classList.toggle('d-none', !match);
      if (match) found++;
    });
    note.textContent = found ? '' : 'No articles match your search.';
  };

  searchForm.addEventListener('submit', function (event) {
    event.preventDefault();
    filterArticles();
  });
  input.addEventListener('input', filterArticles);
}

// 4. Recipe page: print and share buttons
const printButton = document.querySelector('#print-recipe');
if (printButton) {
  printButton.addEventListener('click', function () { window.print(); });
}

const shareButton = document.querySelector('#share-recipe');
if (shareButton) {
  shareButton.addEventListener('click', async function () {
    const label = shareButton.querySelector('b');
    try {
      if (navigator.share) {
        await navigator.share({ title: document.title, url: location.href });
      } else {
        await navigator.clipboard.writeText(location.href);
        label.textContent = 'Copied';
        setTimeout(function () { label.textContent = 'Share'; }, 2000);
      }
    } catch (error) {
      // The visitor closed the share window: nothing to do
    }
  });
}
