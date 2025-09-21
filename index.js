var typed=new Typed('.typed-text',{strings:['Java Developer','OOP Enthusiast','Problem Solver'],typeSpeed:100,backSpeed:50,loop:true});
const scrollTopBtn=document.getElementById('scrollTopBtn');
window.onscroll=()=>{scrollTopBtn.style.display=(document.documentElement.scrollTop>300)?'block':'none';};
scrollTopBtn.onclick=()=>{window.scrollTo({top:0,behavior:'smooth'});};
const toggle=document.getElementById('toggle');
toggle.addEventListener('change',()=>{document.body.classList.toggle('dark');});
const sections=document.querySelectorAll('.animate');
const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      const skillSpans=entry.target.querySelectorAll('.skill-bar span');
      skillSpans.forEach(span=>{
        span.style.width=span.getAttribute('data-width');
      });
    }
  });
},{threshold:0.2});
sections.forEach(section=>observer.observe(section));
