/**
 * TaskFlow Application Logical Framework Engine
 */
document.addEventListener('DOMContentLoaded', () => {
      
  /* --- A. MOBILE NAVIGATION MENU TOGGLE --- */
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  
  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', !isExpanded);
    navMenu.classList.toggle('active');
    
    const icon = menuToggle.querySelector('i');
    if (navMenu.classList.contains('active')) {
      icon.className = 'fa-solid fa-xmark';
    } else {
      icon.className = 'fa-solid fa-bars';
    }
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.querySelector('i').className = 'fa-solid fa-bars';
    });
  });

  /* --- B. DARK MODE CONTROLLER STATE --- */
  const themeToggle = document.getElementById('themeToggle');
  const currentTheme = localStorage.getItem('theme') || 'light';
  
  if (currentTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeToggle.querySelector('i').className = 'fa-solid fa-sun';
  }

  themeToggle.addEventListener('click', () => {
    let theme = 'light';
    if (document.documentElement.getAttribute('data-theme') !== 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      themeToggle.querySelector('i').className = 'fa-solid fa-sun';
      theme = 'dark';
    } else {
      document.documentElement.removeAttribute('data-theme');
      themeToggle.querySelector('i').className = 'fa-solid fa-moon';
    }
    localStorage.setItem('theme', theme);
  });

  /* --- C. FORM SUBMISSION VALIDATION LOGIC --- */
  const form = document.getElementById('contactForm');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validateField = (inputElement, validationCondition) => {
    if (validationCondition) {
      inputElement.parentElement.classList.remove('invalid');
      return true;
    } else {
      inputElement.parentElement.classList.add('invalid');
      return false;
    }
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nameEl = document.getElementById('name');
    const emailEl = document.getElementById('email');
    const messageEl = document.getElementById('message');

    const isNameValid = validateField(nameEl, nameEl.value.trim() !== '');
    const isEmailValid = validateField(emailEl, emailRegex.test(emailEl.value.trim()));
    const isMessageValid = validateField(messageEl, messageEl.value.trim() !== '');

    if (isNameValid && isEmailValid && isMessageValid) {
      alert('Transmission success! Your form input vector was delivered securely into local memory state loops.');
      form.reset();
    }
  });

  ['input', 'blur'].forEach(evName => {
    document.getElementById('name').addEventListener(evName, function() {
      validateField(this, this.value.trim() !== '');
    });
    document.getElementById('email').addEventListener(evName, function() {
      validateField(this, emailRegex.test(this.value.trim()));
    });
    document.getElementById('message').addEventListener(evName, function() {
      validateField(this, this.value.trim() !== '');
    });
  });

  /* --- D. API ASYNCHRONOUS DATA INTEGRATION --- */
  const blogGrid = document.getElementById('blogGrid');

  const fetchTechnicalPosts = async () => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=6');
      if (!response.ok) throw new Error('Network status payload processing exception encountered.');
      
      const rawPosts = await response.json();
      blogGrid.innerHTML = ''; 

      rawPosts.forEach(post => {
        const article = document.createElement('article');
        article.className = 'blog-card';
        const truncatedBody = post.body.length > 100 ? post.body.substring(0, 100) + '...' : post.body;

        article.innerHTML = `
          <div class="blog-content">
            <span class="blog-tag">Architecture</span>
            <h3>${post.title.substring(0, 30)}</h3>
            <p>${truncatedBody}</p>
          </div>
        `;
        blogGrid.appendChild(article);
      });

    } catch (error) {
      console.error(error);
      blogGrid.innerHTML = `
        <div class="error-message">
          <i class="fa-solid fa-triangle-exclamation" style="font-size: 2rem; margin-bottom: 12px;"></i>
          <p>Failed to collect remote REST assets. Please review network parameters and rerun pipeline actions manually.</p>
        </div>
      `;
    }
  };

  fetchTechnicalPosts();
});