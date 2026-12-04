// Menu mobile
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

if (burger && nav) {
  burger.addEventListener('click', () => {
    nav.classList.toggle('open');
  });

  // Fermer le menu au clic sur un lien
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
    });
  });
}

// Formulaire de contact (démonstration)
function handleSubmit(event) {
  event.preventDefault();
  alert('Merci pour votre message !\n\nCeci est une démonstration. Pour un site en production, branchez ce formulaire à un service d’envoi d’emails (Formspree, Netlify Forms, etc.).');
  event.target.reset();
  return false;
}