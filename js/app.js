if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/service-worker.js')
  .then(() => console.log('Service Worker registrado'))
  .catch(err => console.warn('SW falló', err));
}

function mostrarInfo() {
  alert("Caso de estudio: https://elsextodelatorre.wordpress.com/wp-content/uploads/2014/09/mates-6c2ba.pdf");
}
