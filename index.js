function onSidebarAction() {
  const sidebar = document.querySelector(".header__sidebar");
  const btn = document.querySelector(".header__sidebar-button");
  const backdrop = document.querySelector(".header__backdrop");

  sidebar.classList.toggle("opened");
  btn.classList.toggle("opened");
  backdrop.classList.toggle("opened");

  const isOpen = sidebar.classList.contains("opened");
  btn.setAttribute("aria-expanded", isOpen);
}
