(function () {
  // Isole le code du site dans une fonction pour éviter de polluer l'espace global.
  "use strict"; // Active le mode strict de JavaScript afin de détecter certaines erreurs.

  // --- Mode sombre : synchronise le thème visuel et l'état accessible du bouton ---
  var root = document.documentElement; // Récupère l'élément HTML qui porte l'attribut du thème.
  var toggle = document.getElementById("theme-toggle"); // Récupère l'interrupteur du mode sombre.
  function applyTheme(theme) {
    // Applique le thème demandé à la page et au bouton.
    root.setAttribute("data-bs-theme", theme); // Demande à Bootstrap d'afficher le thème choisi.
    if (toggle) {
      // Vérifie que le bouton existe avant de modifier ses attributs.
      var dark = theme === "dark"; // Détermine si le thème sombre est activé.
      toggle.setAttribute("aria-pressed", dark ? "true" : "false"); // Annonce l'état activé ou désactivé aux technologies d'assistance.
      toggle.setAttribute(
        "aria-label",
        dark ? "Activer le mode clair" : "Activer le mode sombre",
      ); // Annonce l'action du prochain clic.
    } // Termine la mise à jour des propriétés accessibles du bouton.
  } // Termine la fonction qui synchronise l'affichage et l'accessibilité.
  applyTheme(root.getAttribute("data-bs-theme") || "light"); // Initialise l'état du bouton à partir du thème courant.
  if (toggle) {
    // N'ajoute le comportement de clic que si l'interrupteur est présent.
    toggle.addEventListener("click", function () {
      // Écoute les clics sur l'interrupteur.
      var next =
        root.getAttribute("data-bs-theme") === "dark" ? "light" : "dark"; // Calcule le thème opposé au thème actif.
      applyTheme(next); // Met à jour l'apparence du site et les attributs du bouton.
      try {
        localStorage.setItem("theme", next);
      } catch (e) {
        /* Le stockage peut être indisponible dans certains contextes. */
      } // Mémorise le thème lorsque le navigateur l'autorise.
    }); // Termine l'écouteur de clic.
  } // Termine la configuration de l'interrupteur.

  // --- Accessibilité du menu de navigation --------------------------------
  var menu = document.getElementById("menu"); // Récupère le menu repliable de la navigation.
  var burger = document.querySelector(".navbar-toggler"); // Récupère le bouton qui ouvre et ferme ce menu.
  if (menu && burger) {
    // Vérifie que les deux éléments de navigation sont présents.
    var updateBurgerLabel = function (expanded) {
      // Met à jour l'état et le nom accessible du bouton.
      burger.setAttribute("aria-expanded", expanded ? "true" : "false"); // Annonce si le menu est ouvert ou fermé.
      burger.setAttribute(
        "aria-label",
        expanded ? "Fermer le menu" : "Ouvrir le menu",
      ); // Décrit l'action du bouton.
    }; // Termine la fonction de mise à jour du bouton de navigation.

    updateBurgerLabel(false); // Initialise le menu comme fermé.
    menu.addEventListener("shown.bs.collapse", function () {
      // Réagit à l'ouverture du menu par Bootstrap.
      updateBurgerLabel(true); // Annonce que le menu est ouvert.
    }); // Termine l'écouteur d'ouverture du menu.
    menu.addEventListener("hidden.bs.collapse", function () {
      // Réagit à la fermeture du menu par Bootstrap.
      updateBurgerLabel(false); // Annonce que le menu est fermé.
    }); // Termine l'écouteur de fermeture du menu.
    document.addEventListener("keydown", function (event) {
      // Écoute les touches pressées dans le document.
      if (
        event.key === "Escape" &&
        burger.getAttribute("aria-expanded") === "true"
      ) {
        // Vérifie Échap lorsque le menu est ouvert.
        bootstrap.Collapse.getOrCreateInstance(menu).hide(); // Ferme le menu avec le composant Bootstrap.
        burger.focus(); // Replace le focus clavier sur le bouton du menu.
      } // Termine le traitement de la touche Échap.
    }); // Termine l'écouteur des touches du clavier.
  } // Termine la configuration de l'accessibilité du menu.

  // --- Année du pied de page ----------------------------------------------
  var year = document.getElementById("annee"); // Récupère l'emplacement de l'année dans le pied de page.
  if (year) year.textContent = new Date().getFullYear(); // Affiche l'année actuelle si cet emplacement existe.

  // --- Modale de service (page Services) ----------------------------------
  var serviceModal = document.getElementById("serviceModal"); // Récupère la fenêtre modale de la page Services.
  if (serviceModal) {
    // Configure la modale uniquement sur la page qui la contient.
    var modalTrigger = null; // Conserve le bouton qui a ouvert la modale pour y rendre le focus ensuite.

    serviceModal.addEventListener("show.bs.modal", function (event) {
      // Prépare les détails juste avant l'ouverture de la modale.
      var btn = event.relatedTarget; // Récupère le bouton ayant déclenché l'ouverture.
      if (!btn) return; // Arrête le traitement si aucun bouton déclencheur n'est disponible.
      modalTrigger = btn; // Mémorise le déclencheur pour restaurer le focus après fermeture.
      document.getElementById("serviceModalLabel").textContent =
        btn.getAttribute("data-titre"); // Insère le titre du service sélectionné.
      document.getElementById("serviceModalDetail").textContent =
        btn.getAttribute("data-detail"); // Insère le détail du service.
      document.getElementById("serviceModalFrequence").textContent =
        btn.getAttribute("data-frequence"); // Insère la fréquence du service.
      document.getElementById("serviceModalLien").href = // Commence à construire le lien vers le formulaire de contact.
        "contact.html?service=" +
        encodeURIComponent(btn.getAttribute("data-valeur")); // Ajoute le service sélectionné à l'URL de contact.
    }); // Termine l'écouteur de préparation de la modale.

    serviceModal.addEventListener("shown.bs.modal", function () {
      // Réagit une fois la modale entièrement affichée.
      serviceModal.querySelector(".btn-close").focus(); // Place le focus sur le bouton qui ferme la modale.
    }); // Termine l'écouteur d'ouverture de la modale.

    serviceModal.addEventListener("hidden.bs.modal", function () {
      // Réagit à la fermeture complète de la modale.
      if (modalTrigger) {
        // Vérifie qu'un bouton avait déclenché l'ouverture.
        modalTrigger.focus(); // Rend le focus clavier au bouton d'origine.
        modalTrigger = null; // Efface la référence au bouton après restauration du focus.
      } // Termine la restauration du focus.
    }); // Termine l'écouteur de fermeture de la modale.
  } // Termine la configuration de la modale.

  // --- Formulaire de contact (validation Bootstrap + toast) ---------------
  var form = document.getElementById("form-contact"); // Récupère le formulaire s'il est présent sur cette page.
  if (form) {
    // Configure le formulaire uniquement sur la page Contact.
    var select = document.getElementById("service"); // Récupère la liste déroulante du service demandé.
    var wanted = new URLSearchParams(window.location.search).get("service"); // Lit le service transmis dans l'adresse de la page.
    if (wanted && select) select.value = wanted; // Présélectionne ce service si la valeur et la liste existent.

    form.addEventListener("submit", function (event) {
      // Intercepte l'envoi du formulaire pour le valider côté navigateur.
      event.preventDefault(); // Empêche le rechargement de la page lors de la soumission.
      if (!form.checkValidity()) {
        // Vérifie les contraintes HTML des champs.
        event.stopPropagation(); // Empêche la propagation de l'événement de soumission invalide.
        form.classList.add("was-validated"); // Demande à Bootstrap d'afficher les états de validation.
        var firstInvalid = form.querySelector(":invalid"); // Cherche le premier champ qui ne respecte pas ses contraintes.
        if (firstInvalid) firstInvalid.focus(); // Place le focus sur ce champ pour faciliter sa correction.
        return; // Arrête le traitement tant que le formulaire est invalide.
      } // Termine le traitement du formulaire invalide.
      // Pas de serveur : on simule l'envoi (à brancher sur Formspree, etc. si besoin).
      var toastEl = document.getElementById("toast-envoi"); // Récupère le message de confirmation Bootstrap.
      form.reset(); // Vide les champs après la soumission simulée.
      form.classList.remove("was-validated"); // Retire les styles de validation après la remise à zéro.
      document.getElementById("nom").focus(); // Replace le focus sur le champ du nom.
      bootstrap.Toast.getOrCreateInstance(toastEl).show(); // Affiche la confirmation de soumission.
    }); // Termine l'écouteur de soumission du formulaire.
  } // Termine la configuration du formulaire de contact.
})(); // Exécute immédiatement la fonction qui contient les scripts de la page.
