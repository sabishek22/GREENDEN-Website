let menu = document.getElementById("menu-icon")

let nav = document.getElementById("sideNav")

let closenav = document.getElementById("close")

menu.addEventListener("click",function(){

    nav.style.right=0
})




closenav.addEventListener("click",function(){
    

    nav.style.right="-50%"
})

//SEARCH FUNCTIONALITY//

let container = document.getElementById("product-container")

let search = document.getElementById("search")

productList = container.querySelectorAll("div")

search.addEventListener("keyup",function(){

    let enteredValue = event.target.value.toUpperCase()

    for (i=0 ; i<productList.length ; i++){
        
        let productName = productList[i].querySelector("h3").textContent

        if (productName.toUpperCase().indexOf(enteredValue)<0){
            productList[i].style.display="none"
        } else {
            productList[i].style.display="block"
        }
    }
})