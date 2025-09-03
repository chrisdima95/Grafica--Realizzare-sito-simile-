document.querySelectorAll('.btn-underline').forEach(btn => {
  btn.addEventListener('click', function() {
    const color = btn.getAttribute('data-color');
    const text = document.getElementById('underline-text');
    text.className = 'highlight ' + color;
  });
});