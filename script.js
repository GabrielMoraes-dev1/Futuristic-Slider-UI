const slides = document.querySelectorAll(".slide");
let index = 0;

function change(dir) {
  slides[index].classList.remove("active");
  index = (index + dir + slides.length) % slides.length;
  slides[index].classList.add("active");
}

document.getElementById("next").onclick = () => change(1);
document.getElementById("prev").onclick = () => change(-1);

// Parallax sutil no mouse
document.querySelector(".scene").addEventListener("mousemove", e => {
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;

  document.querySelector(".slide.active").style.transform =
    `rotateY(${x}deg) rotateX(${-y}deg)`;
});
