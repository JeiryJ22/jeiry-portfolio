const toggleMenu = document.querySelector("#toggle");
const navMenu = document.querySelector("#navMenu");
const closeMenu = document.querySelector("#nav-close");
const formContact = document.querySelector("#formContact");
const footerYear = document.querySelector("#year");

const date = new Date();
const currentYear = date.getFullYear();
footerYear.textContent = currentYear;

const links = document.querySelectorAll(".nav-link");

//events
links.forEach(link => link.addEventListener("click", linkExecution));

toggleMenu.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});

closeMenu.addEventListener("click", () => {
  linkExecution();
});

formContact.addEventListener("submit", e => {
  e.preventDefault();

  const name = document.querySelector("#name");
  const email = document.querySelector("#email");
  const message = document.querySelector("#message");

  if (name.value.trim() === "" || email.value.trim() === "" || message.value.trim() === "") {
    alertMessage("Please! Fill all the inputs");
    return;
  }

  warningMessage("Sorry! This is just a test. You`re not available to send mails");
})


//funct...
function linkExecution() {
  navMenu.classList.remove("show");
}

function alertMessage(msg) {
  const alert = document.querySelector(".danger");

  if (!alert) {
    const error = document.createElement("div");
    error.classList.add("danger");
    error.textContent = msg;
    formContact.appendChild(error);

    setTimeout(() => {
      error.remove();
    }, 3000);
  }
  return;
}

function warningMessage(msg) {
  const alert = document.querySelector(".warning");

  if (!alert) {
    const warning = document.createElement("div");
    warning.classList.add("warning");
    warning.textContent = msg;
    formContact.appendChild(warning);

    setTimeout(() => {
      warning.remove();
    }, 3000);
  }
  document.querySelector("#name").value = "";
  document.querySelector("#email").value = "";
  document.querySelector("#message").value = "";
  return;
}





