const roles = [
  "Engineering Student",
  "Frontend Developer",
  "UI/UX Designer",
  "JavaScript Enthusiast",
  "Problem Solver"
];

let roleIndex = 0;
let charIndex = 0;
let currentRole = "";
let isDeleting = false;

function typeEffect() {

  const typingElement = document.getElementById("typing");

  if (!typingElement) return;

  currentRole = roles[roleIndex];

  if (!isDeleting) {

    typingElement.textContent =
      currentRole.substring(0, charIndex + 1);

    charIndex++;

    if (charIndex === currentRole.length) {

      isDeleting = true;

      setTimeout(typeEffect, 1500);

      return;
    }

  } else {

    typingElement.textContent =
      currentRole.substring(0, charIndex - 1);

    charIndex--;

    if (charIndex === 0) {

      isDeleting = false;

      roleIndex++;

      if (roleIndex === roles.length) {
        roleIndex = 0;
      }

    }

  }

  setTimeout(typeEffect, isDeleting ? 50 : 100);
}

typeEffect();




// Navbar Background Change

window.addEventListener("scroll", () => {

const navbar =
document.querySelector(".custom-nav");

if(!navbar) return;

if(window.scrollY > 50){

navbar.style.background =
"rgba(15,23,42,0.95)";

}
else{

navbar.style.background =
"rgba(15,23,42,0.85)";

}

});


// Scroll Reveal Animation

const revealElements =
document.querySelectorAll(
".glass-card, .skill-card, .project-card"
);

const observer =
new IntersectionObserver(entries => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.style.opacity = "1";

entry.target.style.transform =
"translateY(0px)";

}

});

});

revealElements.forEach(element => {

element.style.opacity = "0";

element.style.transform =
"translateY(50px)";

element.style.transition =
"all 0.8s ease";

observer.observe(element);

});
function addStudent(){

const name =
document.getElementById("studentName").value;

const dept =
document.getElementById("studentDept").value;

if(name === "" || dept === ""){

alert("Please fill all fields");
return;

}

students.push({
name:name,
dept:dept
});

saveData();
displayStudents();

document.getElementById("studentName").value="";
document.getElementById("studentDept").value="";

}