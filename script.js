const reveal = document.querySelectorAll(
".skill-card,.project-card,.about-content"
);

window.addEventListener("scroll",()=>{

reveal.forEach(item=>{

const top=item.getBoundingClientRect().top;

if(top < window.innerHeight - 100){

item.classList.add("show");

}

});

});

reveal.forEach(item=>{

item.style.opacity="0";
item.style.transform="translateY(40px)";
item.style.transition=".8s";

});

const observer = new IntersectionObserver(entries => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform="translateY(0)";

}

});

});

reveal.forEach(item=>{

observer.observe(item);

});