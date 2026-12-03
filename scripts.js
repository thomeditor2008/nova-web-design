
const menuToggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

menuToggle.onclick = function () {

    const ouvert = menu.classList.toggle("active");

    menuToggle.textContent = ouvert ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", ouvert);

};

// Fermer le menu après avoir choisi un lien

document.querySelectorAll("#menu a").forEach(function (lien) {

    lien.onclick = function () {

        menu.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");

    };

});

// Formulaire de contact

const formulaire = document.getElementById("contact-form");

formulaire.addEventListener("submit", function (event) {

    event.preventDefault();

    let nom = document.getElementById("nom").value.trim();
    let email = document.getElementById("email").value.trim();
    let telephone = document.getElementById("telephone").value.trim();
    let resultat = document.getElementById("resultat");

    if (nom === "") {

        resultat.textContent = "Veuillez entrer votre nom.";
        resultat.style.color = "#f87171";

    } else if (!email.includes("@")) {

        resultat.textContent = "Veuillez entrer un courriel valide.";
        resultat.style.color = "#f87171";

    } else if (telephone.replace(/\D/g, "").length < 10) {

        resultat.textContent = "Veuillez entrer un numéro de téléphone valide.";
        resultat.style.color = "#f87171";

    } else {

        resultat.textContent = "Merci " + nom + " ! Formulaire validé. Aucun message envoyé (mode démonstration).";
        resultat.style.color = "#86efac";

    }

});
const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        } else {
            entry.target.classList.remove("visible");
        }

    });

}, { threshold: 0.2 });

document.querySelectorAll(".reveal").forEach(function(element) {
    observer.observe(element);
});