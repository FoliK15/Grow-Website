const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const trigger = item.querySelector(".faq-trigger");

  if (!trigger) {
    return;
  }

  trigger.addEventListener("click", () => {
    const isActive = item.classList.contains("active");

    faqItems.forEach((entry) => entry.classList.remove("active"));

    if (!isActive) {
      item.classList.add("active");
    }
  });
});
