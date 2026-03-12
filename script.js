const fa = document.createElement('script');
fa.src = "https://kit.fontawesome.com/a65380176c.js";
fa.crossOrigin = "anonymous";
document.head.appendChild(fa);
    
const toggleButton = document.getElementById('nav-toggle');
const navlinks = document.getElementById('nav-links');
    toggleButton.addEventListener('click', () => {
        navlinks.classList.toggle('active');
}); 

// ===== Button Click Effects =====


// ===== Sign In Popup =====
const openSigninBtn = document.getElementById('openSigninBtn');
const closeSigninBtn = document.getElementById('closeSigninBtn');
const signinOverlay = document.getElementById('signinOverlay');

openSigninBtn.addEventListener('click', () => signinOverlay.classList.add('show'));
closeSigninBtn.addEventListener('click', () => signinOverlay.classList.remove('show'));
signinOverlay.addEventListener('click', e => {
  if (e.target === signinOverlay) signinOverlay.classList.remove('show');
});

// ===== Sign Up Popup =====
const openSignupBtn = document.getElementById('openSignupBtn');
const closeSignupBtn = document.getElementById('closeSignupBtn');
const signupOverlay = document.getElementById('signupOverlay');

openSignupBtn.addEventListener('click', () => signupOverlay.classList.add('show'));
closeSignupBtn.addEventListener('click', () => signupOverlay.classList.remove('show'));
signupOverlay.addEventListener('click', e => {
  if (e.target === signupOverlay) signupOverlay.classList.remove('show');
});

// ===== Forgot Password =====
const openForgotBtn = document.getElementById('openForgotBtn');


openForgotBtn.addEventListener('click', () => {
  signinOverlay.classList.remove('show');
  alert('Forgot Password functionality is not implemented yet.')
});

// ===== Get Started Button =====
const getStartBtn = document.getElementById('getStartBtn');
getStartBtn.addEventListener('click', () => {
   window.location.href = 'customers page.html'; 
});

// ===== See Example Button =====
const seeExampleBtn = document.getElementById('seeExampleBtn');
seeExampleBtn.addEventListener('click', () => {
   window.location.href = '#'; 
});


