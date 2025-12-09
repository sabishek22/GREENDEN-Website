let menu = document.getElementById("menu-icon")

let nav = document.getElementById("sideNav")

let closenav = document.getElementById("close")

menu.addEventListener("click",function(){

    nav.style.right=0
})




closenav.addEventListener("click",function(){
    

    nav.style.right="-50%"
})