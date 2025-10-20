
// Small interactions (no libraries)
document.addEventListener('DOMContentLoaded', function(){
  // You can add analytics hooks here later
  // Mobile nav toggle
  var hamburger = document.querySelector('.brand-hamburger');
  var body = document.body;
  var nav = document.querySelector('nav');
  if(hamburger && nav){
    hamburger.addEventListener('click', function(e){
      var open = body.classList.toggle('nav-open');
      hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    // Close when clicking a nav link
    nav.addEventListener('click', function(e){
      if(e.target.tagName === 'A'){
        body.classList.remove('nav-open');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });

    // Close when clicking outside nav on mobile
    document.addEventListener('click', function(e){
      if(body.classList.contains('nav-open') && !nav.contains(e.target) && !hamburger.contains(e.target)){
        body.classList.remove('nav-open');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });
  }
});
