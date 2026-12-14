const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const links = navLinks.querySelectorAll('a');

// Open or close mobile menu when hamburger icon is tapped
menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Close mobile menu automatically when a link is clicked
links.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});
