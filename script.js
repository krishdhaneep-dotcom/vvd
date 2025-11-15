// script.js - dark theme version
(function(){
  // Demo auth: sets a sessionStorage flag for demo users.
  function setAuth(){ sessionStorage.setItem('studentshow_authenticated','1'); updateNav(); }
  function clearAuth(){ sessionStorage.removeItem('studentshow_authenticated'); updateNav(); }

  // Update nav elements that appear on protected pages
  function updateNav(){
    var isAuth = sessionStorage.getItem('studentshow_authenticated') === '1';
    var navLogin = document.getElementById('navLogin');
    var navLogout = document.getElementById('navLogout');
    if(navLogin) navLogin.style.display = isAuth ? 'none' : 'inline-block';
    if(navLogout) navLogout.style.display = isAuth ? 'inline-block' : 'none';
  }

  // Demo login button on login.html
  var demoBtn = document.getElementById('demoLogin');
  if(demoBtn){
    demoBtn.addEventListener('click', function(){
      setAuth();
      // Redirect to showcase after a short animated feel
      setTimeout(function(){ window.location.href = 'showcase.html'; }, 220);
    });
  }

  // Logout handler
  var navLogoutBtn = document.getElementById('navLogout');
  if(navLogoutBtn){
    navLogoutBtn.addEventListener('click', function(e){
      e.preventDefault();
      clearAuth();
      window.location.href = 'login.html';
    });
  }

  // Protect pages that require auth: when user lands on them, redirect to login if not authenticated.
  var protectedPages = ['showcase.html','vikram.html','mokshith.html','vivek.html','hrithik.html'];
  var current = window.location.pathname.split('/').pop();
  if(protectedPages.indexOf(current) !== -1){
    var isAuth = sessionStorage.getItem('studentshow_authenticated') === '1';
    if(!isAuth){
      // Redirect to login (real backend integrators should replace with server-side checks)
      window.location.href = 'login.html';
    }
  }

  // initialize nav
  updateNav();
})();