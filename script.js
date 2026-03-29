function toggleMenu() {
  document.querySelector('.nav-links').classList.toggle('show');
}

// ======== SUBSCRIBE FORM HANDLING ========
document.getElementById('subscribe-form')?.addEventListener('submit', (e) => {
  e.preventDefault();

  const fname = document.getElementById('fname').value;
  const lname = document.getElementById('lname').value;
  const membership = document.getElementById('membership').value;
  const email = document.getElementById('email').value;

  if (fname && lname && membership && email) {
    alert(`🎉 Thank you, ${fname} ${lname}!\nYou have successfully subscribed to the ${membership} plan.`);
    e.target.reset();
  } else {
    alert('⚠️ Please fill in all required fields.');
  }
});

// ======== SIGN-UP FORM HANDLING ========
document.getElementById('signup-form')?.addEventListener('submit', (e) => {
  e.preventDefault();

  const email = e.target.querySelector('#signup-email').value;
  const password = e.target.querySelector('#signup-password').value;

  if (email && password) {
    alert(`✅ Account created successfully for ${email}!`);
    e.target.reset();
  } else {    
    alert('⚠️ Please enter both email and password.');
  }
});



// about
// Fade-in animation for "About" sections
document.addEventListener('DOMContentLoaded', () => {
  const elements = document.querySelectorAll('.why-item, .video-item');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('appear');
      }
    });
  }, { threshold: 0.2 });

  elements.forEach(el => {
    el.classList.add('before-appear');
    observer.observe(el);
  });
});