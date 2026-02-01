const modal = document.querySelector(".modal");
const openButton = document.querySelector("[data-modal-trigger]");
const closeButton = document.querySelector(".modal-close");

const openModal = () => {
  modal.removeAttribute("hidden");
  document.body.style.overflow = "hidden";
};

const closeModal = () => {
  modal.setAttribute("hidden", "");
  document.body.style.overflow = "";
};

openButton.addEventListener("click", openModal);
closeButton.addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hasAttribute("hidden")) {
    closeModal();
  }
});
