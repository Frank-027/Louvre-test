// Wacht tot de volledige DOM geladen is
document.addEventListener("DOMContentLoaded", function() {
  const translations = {
  "nl": {
    "slogan": "Van koninklijk paleis tot 's werelds beroemdste kunstmuseum aan de Seine.",
    "introTitle": "Introductie",
    "intro": "Het Musée du Louvre ligt in het hart van Parijs en is een van de grootste en meest bezochte musea ter wereld.\n          Oorspronkelijk diende het gebouw als een middeleeuwse vesting en later als koninklijk residentiepaleis.\n          Vandaag bewonder je er duizenden kunstwerken, waaronder de Mona Lisa en de Venus van Milo.\n          Met de iconische glazen piramide op de binnenplaats combineert het museum historische grandeur met moderne architectuur.",
    "extra": "Wist je dat het Louvre zo gigantisch is dat je er weken zou kunnen rondlopen als je elk kunstwerk één minuut bekijkt?\n            Bovendien bevinden zich onder de glazen piramide uitgebreide ondergrondse galerijen en toegangspunten die de bezoekersstromen helpen spreiden.",
    "caption": "De glazen piramide op de Cour Napoléon.",
    "practical": "Praktische informatie",
    "warning": "Let op: openingsuren, tarieven en toegangsvoorwaarden kunnen op elk moment wijzigen.",
    "audioTitle": "Luistergids",
    "audioIntro": "Zet je oortjes of hoofdtelefoon op en beluister dit korte audiofragment met achtergrond en tips voor je bezoek aan het Louvre.",
    "checkTitle": "Bezoek-checklist",
    "checkIntro": "Vink de punten aan terwijl je je bezoek voorbereidt of ter plaatse afrondt:",
    "check0": "Ticket of reservatie gecontroleerd",
    "check1": "Route met de metro of te voet bekeken",
    "check2": "Geluidsfragment (luistergids) beluisterd",
    "check3": "Favoriete zalen of kunstwerken aangeduid",
    "label0": "Adres:",
    "info0": "Rue de Rivoli, 75001 Parijs, Frankrijk",
    "label1": "Bereikbaarheid:",
    "info1": "Metrostation Palais Royal – Musée du Louvre (lijnen 1 en 7).",
    "label2": "Openingsuren:",
    "info2": "Meestal dagelijks geopend (vaak gesloten op dinsdag); controleer vooraf de actuele uren.",
    "label3": "Bezoekadvies:",
    "info3": "Reserveer vooraf een tijdslot, draag comfortabele schoenen en voorzie voldoende tijd voor de veiligheidscontrole.",
    "name": "Naam:",
    "class": "Klas:",
    "imageAlt": "De glazen piramide en historische vleugels van het Musée du Louvre in Parijs",
    "audioFallback": "Je browser ondersteunt het audio-element niet."
  },
  "fr": {
    "slogan": "De palais royal au musée d’art le plus célèbre du monde, au bord de la Seine.",
    "introTitle": "Introduction",
    "intro": "Le musée du Louvre se situe au cœur de Paris et compte parmi les musées les plus grands et les plus visités au monde. À l’origine, le bâtiment servait de forteresse médiévale, puis de résidence royale. Aujourd’hui, on peut y admirer des milliers d’œuvres, dont la Joconde et la Vénus de Milo. Avec son emblématique pyramide de verre dans la cour, le musée associe grandeur historique et architecture moderne.",
    "extra": "Saviez-vous que le Louvre est si vaste qu’il faudrait des semaines pour le parcourir en consacrant une minute à chaque œuvre ? Sous la pyramide de verre se trouvent également de vastes galeries souterraines et des accès qui facilitent la circulation des visiteurs.",
    "caption": "La pyramide de verre dans la cour Napoléon.",
    "practical": "Informations pratiques",
    "warning": "Attention : les horaires, les tarifs et les conditions d’accès peuvent changer à tout moment.",
    "audioTitle": "Guide audio",
    "audioIntro": "Mettez vos écouteurs ou votre casque et écoutez ce court extrait audio contenant des informations et des conseils pour votre visite du Louvre.",
    "checkTitle": "Liste de visite",
    "checkIntro": "Cochez les éléments au fur et à mesure que vous préparez votre visite ou les réalisez sur place :",
    "check0": "Billet ou réservation vérifié",
    "check1": "Itinéraire en métro ou à pied consulté",
    "check2": "Extrait audio (guide audio) écouté",
    "check3": "Salles ou œuvres préférées repérées",
    "label0": "Adresse :",
    "info0": "Rue de Rivoli, 75001 Paris, France",
    "label1": "Accès :",
    "info1": "Station de métro Palais Royal – Musée du Louvre (lignes 1 et 7).",
    "label2": "Horaires :",
    "info2": "Généralement ouvert tous les jours (souvent fermé le mardi) ; vérifiez les horaires à l’avance.",
    "label3": "Conseils de visite :",
    "info3": "Réservez un créneau à l’avance, portez des chaussures confortables et prévoyez suffisamment de temps pour le contrôle de sécurité.",
    "name": "Nom :",
    "class": "Classe :",
    "imageAlt": "La pyramide de verre et les ailes historiques du musée du Louvre à Paris",
    "audioFallback": "Votre navigateur ne prend pas en charge l’élément audio."
  }
};
  const LANGUAGE_KEY = "paris-louvre-language";
  let language = localStorage.getItem(LANGUAGE_KEY) === "fr" ? "fr" : "nl";

  // 1. Interactie: 'Ontdek meer'-knop
  const ontdekMeerBtn = document.getElementById("ontdek-meer-btn");
  const extraInfoBox = document.getElementById("extra-info");

  if (ontdekMeerBtn && extraInfoBox) {
    ontdekMeerBtn.addEventListener("click", () => {
      extraInfoBox.classList.toggle("hidden");

      const isZichtbaar = !extraInfoBox.classList.contains("hidden");
      ontdekMeerBtn.setAttribute("aria-expanded", String(isZichtbaar));
      ontdekMeerBtn.textContent = language === "fr"
        ? (isZichtbaar ? "Masquer les informations" : "En savoir plus")
        : (isZichtbaar ? "Verberg extra info" : "Ontdek meer");
    });
  }

  // 2. Interactie: Bezoek-checklist en dynamische teller
  const checkboxes = document.querySelectorAll(".checklist-item");
  console.log( checkboxes);
  const statusVeld = document.getElementById("checklist-status");

  const STORAGE_KEY = "paris-louvre-checklist";

  function updateChecklistTeller() {
    if (!statusVeld) return;

    const totaal = checkboxes.length;
    let aangevinktAantal = 0;

    checkboxes.forEach((box) => {
      if (box.checked) {
        aangevinktAantal += 1;
      }
    });

    statusVeld.textContent = language === "fr"
      ? `${aangevinktAantal} sur ${totaal} terminés`
      : `${aangevinktAantal} van ${totaal} klaar`;
  }

  function bewaarChecklist() {
    const checklistStatus = Array.from(checkboxes).map((box) => box.checked);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(checklistStatus));
  }

  function herstelChecklist() {
    const opgeslagenData = localStorage.getItem(STORAGE_KEY);
    if ( opgeslagenData === null ) return;

    const checklistStatus = JSON.parse(opgeslagenData);

    checkboxes.forEach((box, index) => {
      box.checked = checklistStatus[index] === true;
    });
  }

  checkboxes.forEach((box) => {
    box.addEventListener("change", () => {
      updateChecklistTeller();
      bewaarChecklist();
    });
  });

  // Zet de teller meteen juist bij het laden van de pagina
  function setLanguage(newLanguage) {
    language = newLanguage === "fr" ? "fr" : "nl";
    document.documentElement.lang = language;
    document.querySelectorAll("[data-i18n]").forEach(element => {
      element.textContent = translations[language][element.dataset.i18n];
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(element => {
      element.alt = translations[language][element.dataset.i18nAlt];
    });
    document.querySelectorAll("[data-language]").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.language === language));
    });
    const open = !extraInfoBox.classList.contains("hidden");
    ontdekMeerBtn.textContent = language === "fr"
      ? (open ? "Masquer les informations" : "En savoir plus")
      : (open ? "Verberg extra info" : "Ontdek meer");
    updateChecklistTeller();
    localStorage.setItem(LANGUAGE_KEY, language);
  }

  document.querySelectorAll("[data-language]").forEach(button => {
    button.addEventListener("click", () => setLanguage(button.dataset.language));
  });
  herstelChecklist();
  setLanguage(language);
});

// ========================================
// Registratie Service Worker
// ========================================

if ("serviceWorker" in navigator) {

    navigator.serviceWorker.register("./service-worker.js")

        .then((registration) => {
            console.log("Service worker geregistreerd");
            console.log("Scope:", registration.scope);
        })

        .catch((error) => {
            console.error("Registratie mislukt:", error);
        });
}