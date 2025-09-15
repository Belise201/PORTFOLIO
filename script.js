// ====== SCRIPT.JS ======

document.addEventListener('DOMContentLoaded', () => {
  // Loader hide after page load
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    loader.classList.add('hidden');
  });

  // Dark mode toggle
  const darkModeToggle = document.getElementById('darkModeToggle');
  darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    // Save preference to localStorage
    if (document.body.classList.contains('dark')) {
      localStorage.setItem('darkMode', 'enabled');
    } else {
      localStorage.removeItem('darkMode');
    }
  });

  // Apply saved dark mode preference on load
  if (localStorage.getItem('darkMode') === 'enabled') {
    document.body.classList.add('dark');
  }

  // Typed text effect
  const typedTextSpan = document.querySelector('.typed-text');
  const cursorSpan = document.querySelector('.cursor');

  const textArray = [
    'Software Engineer',
    'Web Developer',
    'Lifelong Learner'
  ];
  const typingDelay = 120;
  const erasingDelay = 60;
  const newTextDelay = 1800;
  let textArrayIndex = 0;
  let charIndex = 0;

  function type() {
    if (charIndex < textArray[textArrayIndex].length) {
      if(!cursorSpan.classList.contains('typing')) cursorSpan.classList.add('typing');
      typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
      charIndex++;
      setTimeout(type, typingDelay);
    } else {
      cursorSpan.classList.remove('typing');
      setTimeout(erase, newTextDelay);
    }
  }

  function erase() {
    if (charIndex > 0) {
      if(!cursorSpan.classList.contains('typing')) cursorSpan.classList.add('typing');
      typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
      charIndex--;
      setTimeout(erase, erasingDelay);
    } else {
      cursorSpan.classList.remove('typing');
      textArrayIndex++;
      if(textArrayIndex >= textArray.length) textArrayIndex = 0;
      setTimeout(type, typingDelay + 1100);
    }
  }

  if(textArray.length) setTimeout(type, newTextDelay + 250);

  // Reveal elements on scroll
  const reveals = document.querySelectorAll('.reveal');
  function revealOnScroll() {
    const windowHeight = window.innerHeight;
    reveals.forEach(el => {
      const elementTop = el.getBoundingClientRect().top;
      const revealPoint = 150;

      if(elementTop < windowHeight - revealPoint) {
        el.classList.add('active');
        // For skills bars animate width
        if(el.id === 'skills') {
          const skills = el.querySelectorAll('.skill');
          skills.forEach(skill => {
            const bar = skill.querySelector('.bar');
            const width = bar.style.width || '0';
            bar.style.width = '0';
            setTimeout(() => {
              bar.style.width = width;
            }, 150);
          });
        }
      } else {
        el.classList.remove('active');
        // Reset skills bars on scroll up
        if(el.id === 'skills') {
          const skills = el.querySelectorAll('.skill');
          skills.forEach(skill => {
            const bar = skill.querySelector('.bar');
            bar.style.width = '0';
          });
        }
      }
    });
  }
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // Trigger on load

  // Project tabs filtering
  const tabs = document.querySelectorAll('.tab');
  const projects = document.querySelectorAll('.project-card');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Remove active class from all tabs
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const category = tab.getAttribute('data-category');

      projects.forEach(project => {
        if(category === 'all' || project.getAttribute('data-category') === category) {
          project.style.display = 'block';
          setTimeout(() => {
            project.style.opacity = '1';
            project.style.transform = 'translateY(0)';
          }, 20);
        } else {
          project.style.opacity = '0';
          project.style.transform = 'translateY(25px)';
          setTimeout(() => {
            project.style.display = 'none';
          }, 300);
        }
      });
    });
  });
  const searchInput = document.getElementById('projectSearch');
const projectCards = document.querySelectorAll('.project-card');

searchInput.addEventListener('input', () => {
  const keyword = searchInput.value.toLowerCase();

  projectCards.forEach(card => {
    const text = card.innerText.toLowerCase();
    const tags = card.getAttribute('data-tags');
    if (text.includes(keyword) || tags.includes(keyword)) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
});


  // Back-to-top button
  const backToTop = document.querySelector('.back-to-top');
  window.addEventListener('scroll', () => {
    if(window.scrollY > 400) {
      backToTop.style.opacity = '1';
      backToTop.style.pointerEvents = 'auto';
    } else {
      backToTop.style.opacity = '0';
      backToTop.style.pointerEvents = 'none';
    }
  });

  backToTop.addEventListener('click', e => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});