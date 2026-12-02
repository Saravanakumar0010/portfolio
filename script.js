  // Send submissions to the hosted form endpoint with a useful inbox subject.
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', () => {
      const subject = document.getElementById('contactSubject').value.trim();
      contactForm.elements._subject.value = subject
        ? `Portfolio inquiry: ${subject}`
        : 'New portfolio inquiry';
    });
  }

  const copyrightYear = document.getElementById('copyrightYear');
  if (copyrightYear) copyrightYear.textContent = new Date().getFullYear();

  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 70);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.01, rootMargin: '0px 0px -20px 0px' });
  reveals.forEach(el => observer.observe(el));

  // Force all reveals visible immediately on load
  window.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
  });

  // Also run right away in case DOMContentLoaded already fired
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));

