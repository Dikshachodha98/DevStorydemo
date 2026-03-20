let btns = document.querySelectorAll(".devstory-budget-btn");

let name = document.getElementById("devstoryName");
let phone = document.getElementById("devstoryPhone");
let email = document.getElementById("devstoryEmail");

let nameError = document.getElementById("nameError");
let phoneError = document.getElementById("phoneError");
let emailError = document.getElementById("emailError");

btns.forEach(function(btn){

btn.addEventListener("click",function(){

if(name.value=="" || phone.value=="" || email.value==""){

if(name.value=="") nameError.style.display="block";
if(phone.value=="") phoneError.style.display="block";
if(email.value=="") emailError.style.display="block";

return;
}

btns.forEach(function(b){
b.classList.remove("active");
});

btn.classList.add("active");

});

});


document.addEventListener("DOMContentLoaded", function () {

  
    let el = document.getElementById("circleText");
    let text = el.innerText;
  
    el.innerHTML = "";
  
    let radius = 130;
    let angle = 0;
    let step = 360 / text.length;
  
    for (let i = 0; i < text.length; i++) {
      let span = document.createElement("span");
      span.innerText = text[i];
  
      span.style.transform =
        "rotate(" + angle + "deg) translate(" + radius + "px) rotate(90deg)";
  
      el.appendChild(span);
      angle += step;
    }
  
    
    let section = document.getElementById("testimonialSection");
    let cards = document.querySelectorAll(".card");
  
    let triggered = false;
  
    window.addEventListener("scroll", function () {
  
      let rect = section.getBoundingClientRect();
  
      if (rect.top < window.innerHeight - 150 && !triggered) {
  
        triggered = true;
  
        for (let i = 0; i < cards.length; i++) {
  
          setTimeout(function () {
            cards[i].classList.add("show");
          }, i * 600); 
  
        }
  
      }
  
    });
  
  });
  document.addEventListener("DOMContentLoaded", function () {

    const section = document.querySelector(".testimonial-section");
    const cards = document.querySelectorAll(".ds-testimonial-item");
  
    let triggered = false;
  
    window.addEventListener("scroll", function () {
  
      const rect = section.getBoundingClientRect();
  
      const sectionMiddle = rect.top + rect.height / 2;
      const screenMiddle = window.innerHeight / 2;
  
      if (sectionMiddle <= screenMiddle && !triggered) {
  
        triggered = true;
  
        cards.forEach((card, index) => {
          setTimeout(() => {
            card.classList.add("ds-visible");
          }, index * 600); 
        });
  
      }
  
    });
  
  });
