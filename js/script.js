"usestrict"
function windowLoaded() {
  //===================================
  function actions(e) {
    const el = e.target

    if (el.closest(".main-header__button-menu")) {
      const headerNav = document.querySelector(".main-header__nav")
      const iconMenu = document.querySelector(".main-header__button-menu span")

      headerNav.classList.toggle("active")
      iconMenu.classList.toggle("active")
    }

    if (el.closest(".product__button-more")) {
      const productContainer = document.querySelector(".product__grid")
      productContainer.classList.add("active")
    }
  }
  addEventListener("click", actions)

  //===========================================================

  function handleScreenChange(e) {
    const screenWidth = window.innerWidth
    const screenHeight = window.innerHeight
    // if (screenWidth <= 767.98)
  }
  handleScreenChange()
  window.addEventListener("resize", handleScreenChange)
}
addEventListener("load", windowLoaded)
