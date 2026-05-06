const scriptURL = 'https://script.google.com/macros/s/AKfycbxHZj64wcVZQW4-iSuiFC0s1k4gJLECUvLcojumxCY7_rA7nJPR5Q6z9LXGHxHNr3Jx0A/exec';

const form = document.forms['signup-form'];

form.addEventListener('submit', e => {
  e.preventDefault();

  fetch(scriptURL, {
    method: 'POST',
    body: new FormData(form)
  })
  .then(response => alert("Signup Successful"))
  .catch(error => console.error('Error!', error.message));
});