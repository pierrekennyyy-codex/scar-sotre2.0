// selection les elements de ma barre de navigation
let bars = document.querySelector("#bars");
let list_bars = document.querySelector(".listbars");

function hiddenbar(){
    //fonction qui assure la marche de la dashboard durant le responsive
    list_bars.classList.toggle("activebar")
    //active ou desactive les 3 bars ou le ptit croix
    bars.classList.toggle("fa-bars")
    bars.classList.toggle("fa-xmark")
}

//augmenter et diminuer la qt au panier
let moins = document.querySelectorAll(".moins")
let plus = document.querySelectorAll(".plus")
let quantite = document.querySelectorAll(".qntt")

//convertir "quantite" en number
quantite.innerHTML = parseInt(quantite.innerHTML);

// diminuer de 1 apres chaque click sur le bouton moins



// augmenter de 1 apres chaque click sur le bouton moins







//augmenter le nombre de produit dans le panier
let Nombre_produit = document.querySelector(".numberproduct")
//conversion en number
Nombre_produit.innerHTML = parseInt(Nombre_produit.innerHTML)

let bouton_produit = document.querySelector(".btn11");
bouton_produit.addEventListener("click",additioner)
function additioner(){
    Nombre_produit.innerHTML = parseInt(Nombre_produit.innerHTML)+1;
}


//faire apparaitre le panier
let panier = document.querySelector(".grandpanier")
function grandpanier(){
    panier.classList.toggle("panier2")
}