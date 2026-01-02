// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
  });
});

// Animasi muncul tiap section
const sections = document.querySelectorAll('section');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');

      // Glow frame foto berubah warna sesuai section
      const profileFrame = document.querySelector('.profile-photo');
      if (!profileFrame) return;

      switch (entry.target.id) {
        case 'home':
          profileFrame.style.boxShadow = '0 0 35px rgba(230,57,70,0.7), 0 0 70px rgba(230,57,70,0.4)';
          break;
        case 'profile':
          profileFrame.style.boxShadow = '0 0 35px rgba(255,195,0,0.7), 0 0 70px rgba(255,195,0,0.4)';
          break;
        case 'info':
          profileFrame.style.boxShadow = '0 0 35px rgba(0,180,216,0.7), 0 0 70px rgba(0,180,216,0.4)';
          break;
        case 'karya':
          profileFrame.style.boxShadow = '0 0 35px rgba(144,224,239,0.7), 0 0 70px rgba(144,224,239,0.4)';
          break;
        case 'media':
          profileFrame.style.boxShadow = '0 0 35px rgba(255,0,110,0.7), 0 0 70px rgba(255,0,110,0.4)';
          break;
        case 'kontak':
          profileFrame.style.boxShadow = '0 0 35px rgba(255,255,255,0.6), 0 0 70px rgba(255,255,255,0.3)';
          break;
      }
    }
  });
}, { threshold: 0.35 });

sections.forEach(sec => observer.observe(sec));

/* PARALLAX TILT EFFECT - FIXED */
document.querySelectorAll('.karya-frame').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = -(y - centerY) / 18;
    const rotateY = (x - centerX) / 18;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'rotateX(0) rotateY(0) scale(1)';
  });
});
const footer = document.querySelector('footer');

const footerObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      footer.classList.add('show');
    }
  });
}, { threshold: 0.3 });

footerObserver.observe(footer);
