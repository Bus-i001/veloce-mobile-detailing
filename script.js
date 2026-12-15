const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const links = navLinks.querySelectorAll('a');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

links.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});
