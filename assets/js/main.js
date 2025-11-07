// ======= LIGHTBOX CERTIFICADOS =======
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".close");

document.querySelectorAll(".cert-img").forEach(img => {
  img.addEventListener("click", () => {
    lightbox.style.display = "block";
    lightboxImg.src = img.src;
  });
});

closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = "none";
  }
});

const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

// Cargar tema guardado
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark-mode");
  themeToggle.innerHTML = "<i class='bx bx-sun'></i>";
}

// Cambiar tema al hacer clic
themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark-mode");

  if (body.classList.contains("dark-mode")) {
    themeToggle.innerHTML = "<i class='bx bx-sun'></i>";
    localStorage.setItem("theme", "dark");
  } else {
    themeToggle.innerHTML = "<i class='bx bx-moon'></i>";
    localStorage.setItem("theme", "light");
  }
});
