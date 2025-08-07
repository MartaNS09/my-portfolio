// Модальные окна для проектов
document.addEventListener("DOMContentLoaded", function () {
  const projects = document.querySelectorAll(".project__clickable");

  projects.forEach((project) => {
    project.addEventListener("click", function () {
      const img = this.querySelector("img");
      const title = this.querySelector(".project__title").textContent;

      // Создаем модальное окно
      const modal = document.createElement("div");
      modal.className = "modal active";
      modal.innerHTML = `
                        <div class="modal__content">
                            <button class="modal__close">&times;</button>
                            <img src="${img.src}" alt="${title}" class="modal__image">
                            <h3 class="modal__title">${title}</h3>
                        </div>
                    `;

      document.body.appendChild(modal);
      document.body.style.overflow = "hidden";

      // Закрытие модального окна
      const closeModal = () => {
        modal.classList.remove("active");
        setTimeout(() => {
          document.body.removeChild(modal);
          document.body.style.overflow = "";
        }, 300);
      };

      modal
        .querySelector(".modal__close")
        .addEventListener("click", closeModal);
      modal.addEventListener("click", function (e) {
        if (e.target === modal) closeModal();
      });

      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeModal();
      });
    });
  });
});
