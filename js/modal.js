function initProjectModals() {
  const projects = document.querySelectorAll(".project");

  projects.forEach((project) => {
    project.style.cursor = "pointer";
    project.addEventListener("click", function (e) {
      if (e.target.tagName === "A" || e.target.tagName === "IMG") {
        e.preventDefault();

        const imgSrc =
          project.querySelector("img").currentSrc ||
          project.querySelector("img").src;
        const title = project.querySelector(".project__title").textContent;

        const modal = document.createElement("div");
        modal.className = "modal";
        modal.innerHTML = `
                    <div class="modal__content">
                        <button class="modal__close">&times;</button>
                        <img src="${imgSrc}" alt="${title}" class="modal__image">
                        <h3 class="modal__title">${title}</h3>
                    </div>
                `;

        document.body.appendChild(modal);
        document.body.style.overflow = "hidden";

        const closeModal = () => {
          document.body.removeChild(modal);
          document.body.style.overflow = "";
        };

        modal
          .querySelector(".modal__close")
          .addEventListener("click", closeModal);
        modal.addEventListener("click", function (e) {
          if (e.target === modal) closeModal();
        });

        document.addEventListener("keydown", function escClose(e) {
          if (e.key === "Escape") {
            closeModal();
            document.removeEventListener("keydown", escClose);
          }
        });
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", initProjectModals);
