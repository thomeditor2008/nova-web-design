document.getElementById("soumission").onclick = function () {
    document.getElementById("message").textContent = "Merci pour votre intérêt !";
};

document.getElementById("envoyer").onclick = function () {
    let nom = document.getElementById("nom").value;
    let email = document.getElementById("email").value;
    let telephone = document.getElementById("telephone").value;
    let resultat = document.getElementById("resultat");

    if (nom === "") {
        resultat.textContent = "Veuillez entrer votre nom.";
        resultat.style.color = "red";
    } else if (email === "") {
        resultat.textContent = "Veuillez entrer votre adresse courriel.";
        resultat.style.color = "red";
    } else if (!email.includes("@")) {
        resultat.textContent = "Veuillez entrer une adresse valide.";
        resultat.style.color = "red";
    } else if (telephone === "") {
        resultat.textContent = "Veuillez entrer votre téléphone.";
        resultat.style.color = "red";
    } else {
        resultat.textContent = "Merci pour votre intérêt !";
        resultat.style.color = "lightgreen";
    }
};
document.getElementById("menu-toggle").onclick = function () {
    document.getElementById("menu").classList.toggle("active");
};