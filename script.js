
let bouton = document.getElementById("btn");

let message = document.getElementById("message");

bouton.addEventListener("click", function () {

    message.textContent = "Merci de visiter mon portfolio !";

});
let boutonProjet = document.getElementById("btnProjet");

let detailsProjet = document.getElementById("detailsProjet");

boutonProjet.addEventListener("click", function () {

    detailsProjet.hidden = false;

});
let boutonInfo = document.getElementById("btnInfo");

let information = document.getElementById("info");

boutonInfo.addEventListener("click", function () {

    information.hidden = false;

});