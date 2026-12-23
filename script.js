const icon = document.getElementById("list-image")
const menu = document.getElementById("side-bar")
const section = document.getElementById("section")
menu.style.display = "none"
let condition = false
icon.addEventListener("click",()=> {
  if(condition == true) {
    icon.src = "assets/images/icon-menu.svg"
    menu.style.display = "none"
  }else{
    icon.src = "assets/images/icon-menu-close.svg"
    menu.style.display = "flex"
  }
  condition=!condition
})
