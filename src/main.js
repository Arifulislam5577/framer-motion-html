import { animate, inView, stagger } from "motion";
import SplitType from "split-type";

class Modal {
  constructor(modalActionId, modalOverlayId, modalContentId, modalCloseBtnId) {
    this.modalAction = document.getElementById(modalActionId);
    this.modalOverlay = document.getElementById(modalOverlayId);
    this.modalContent = document.getElementById(modalContentId);
    this.modalCloseBtn = document.getElementById(modalCloseBtnId);

    this.init();
  }
  init() {
    this.modalAction.addEventListener("click", () => this.openModal());
    this.modalOverlay.addEventListener("click", (event) =>
      this.closeModalOutside(event)
    );
    this.modalCloseBtn.addEventListener("click", () => this.closeModal());
    document.addEventListener("keydown", (event) => this.handleKeyDown(event));
  }
  openModal() {
    this.modalOverlay.classList.remove("modal-close");
    this.modalOverlay.classList.add("modal-open");

    animate(
      this.modalContent,
      {
        opacity: [0, 1],
        y: [-50, 0],
      },
      {
        duration: 0.3,
        easing: "ease-out",
      }
    );
  }
  closeModalOutside(event) {
    if (event.target === this.modalOverlay) {
      this.closeModal();
    }
  }
  closeModal() {
    animate(
      this.modalContent,
      {
        opacity: [1, 0],
        y: [0, -50],
      },
      {
        duration: 0.2,
        easing: "ease-in",
        direction: "reverse",
      }
    ).finished.then(() => {
      this.modalOverlay.classList.remove("modal-open");
      this.modalOverlay.classList.add("modal-close");
    });
  }
  handleKeyDown(event) {
    if (event.key === "Escape") {
      this.closeModal();
    }
  }
}

const modalInstance = new Modal(
  "modalAction",
  "modalOverlay",
  "modalContent",
  "modal-close-btn"
);

// Accordion

const accordionHeaders = document.querySelectorAll(".accordion-header");

accordionHeaders.forEach((header) => {
  header.addEventListener("click", () => {
    const targetId = header.dataset.accordionTarget;
    const content = document.getElementById(targetId);
    const icon = header.querySelector(".rotate-icon");

    const isExpanded = content.style.display === "block";

    if (isExpanded) {
      animate(
        content,
        { height: 0 },
        {
          duration: 0.3,
          easing: "ease-in-out",
          complete: () => {
            content.style.display = "none";
          },
        }
      );
      icon.classList.remove("rotate-180");
    } else {
      content.style.display = "block";
      const scrollHeight = content.scrollHeight;

      animate(
        content,
        { height: scrollHeight },
        { duration: 0.3, easing: "ease-in-out" }
      );
      icon.classList.add("rotate-180");
    }
  });
});

// text-appear

function initSectionTitles() {
  const titles = document.querySelectorAll(".text-appear");

  titles.forEach((title) => {
    const titleText = new SplitType(title, { types: "lines" });

    titleText.lines.forEach((line) => {
      const lineText = new SplitType(line, { types: "words" });
      const words = lineText.words;

      // Initial state
      words.forEach((word) => {
        word.style.opacity = 0;
        word.style.transform = "translateY(120px) rotate(21deg)"; // Use rotate
      });

      inView(
        title,
        () => {
          animate(
            words,
            {
              opacity: 1,
              y: 0,
              rotate: 0,
            },
            {
              opacity: 0.4,
              duration: 0.7,
              delay: stagger(0.02),
              easing: "ease-out",
            }
          );
        },
        {
          margin: "0px 0px -50% 0px", // start animation in the middle screen
        }
      );
    });
  });
}

// Call the function when your page loads
document.addEventListener("DOMContentLoaded", initSectionTitles);
