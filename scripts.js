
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

// FORMULAIRE DE CONTACT FORMSPREE


// FORMULAIRE BILINGUE VELNORY

const formulaire = document.getElementById("contact-form");
const resultat = document.getElementById("resultat");
const envoyer = document.getElementById("envoyer");

const anglais = document.documentElement.lang === "en";

formulaire.addEventListener("submit", async function (event) {

    event.preventDefault();

    const telephone = document.getElementById("telephone").value;

    if (telephone.replace(/\D/g, "").length < 10) {

        resultat.textContent = anglais
            ? "Please enter a valid phone number."
            : "Veuillez entrer un numéro de téléphone valide.";

        resultat.style.color = "#f87171";
        return;

    }

    envoyer.disabled = true;

    envoyer.textContent = anglais
        ? "Sending..."
        : "Envoi en cours...";

    resultat.textContent = "";

    try {

        const reponse = await fetch(formulaire.action, {
            method: "POST",
            body: new FormData(formulaire),
            headers: {
                "Accept": "application/json"
            }
        });

        if (reponse.ok) {

            resultat.textContent = anglais
                ? "Thank you! Your request has been successfully sent."
                : "Merci ! Votre demande a bien été envoyée.";

            resultat.style.color = "#86efac";

            formulaire.reset();

        } else {

            resultat.textContent = anglais
                ? "Unable to send your request. Please try again."
                : "Impossible d'envoyer votre demande. Veuillez réessayer.";

            resultat.style.color = "#f87171";

        }

    } catch (erreur) {

        resultat.textContent = anglais
            ? "Connection error. Please try again."
            : "Erreur de connexion. Veuillez réessayer.";

        resultat.style.color = "#f87171";

    } finally {

        envoyer.disabled = false;

        envoyer.textContent = anglais
            ? "Start my project ↗"
            : "Démarrer mon projet ↗";

    }

});

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        } else {
            entry.target.classList.remove("visible");
        }

    });

}, { threshold: 0.2 });

document.querySelectorAll(".reveal").forEach(function (element) {
    observer.observe(element);
});