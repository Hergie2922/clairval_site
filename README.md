# Clairval Nettoyage

Site vitrine responsive réalisé en binôme pour une PME fictive de nettoyage de bureaux, commerces et parties communes d'immeubles.


## Présentation

Le site présente les services, l'histoire de l'entreprise, ses engagements, une FAQ et un formulaire de demande de devis.

- Bootstrap 5.3.3 chargé depuis un CDN
- Charte personnalisée avec variables CSS
- Mise en page responsive
- Navigation, modale, accordéon, carrousel, formulaire et toast
- Mode sombre avec mémorisation locale
- Aucun thème Bootstrap préconçu, constructeur de site ou jQuery

## Organisation des fichiers

```text
clairval/
├── index.html
├── services.html
├── apropos.html
├── contact.html
├── css/
│   └── custom.css
├── js/
│   └── main.js
├── assets/
│   └── images/
├── README.md
└── .nojekyll


## Composants utilisés

- Navbar responsive
- Cartes Bootstrap
- Grille responsive
- Modale unique remplie en JavaScript
- Accordéon FAQ
- Carrousel d'avis clients
- Formulaire validé
- Toast de confirmation
- Bouton de bascule du thème

## Binôme

les noms :

- HOUANSOU Hergie
- LOKOSSOU Marie-Armelle

## Répartition du travail

 -Charte, variables CSS, structure commune,  navbar et footer: HOUANSOU Hergie 
 -Page Accueil, carrousel et contrôle responsive: HOUANSOU Hergie 
 -Page Services, cartes et modale: HOUANSOU Hergie
 -Page À propos et accordéon: LOKOSSOU Marie-Armelle
 -Page Contact, formulaire, toast et coordonnées: LOKOSSOU Marie-Armelle
 -Tests responsive, clavier et Lighthouse: Les deux personnes 
 -GitHub, GitHub Pages et README: Les deux personnes 


## Workflow Git conseillé

1. Chaque personne crée une branche depuis `main`.
2. Chaque modification utilise un commit précis.
3. Chaque branche est poussée sur GitHub.
4. Une pull request ouvre la revue de l'autre personne.
5. Après approbation, la branche est fusionnée dans `main`.

Exemple :

```text
main
├── feature-charte-accueil
└── feature-services-contact
```



