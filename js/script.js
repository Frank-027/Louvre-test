// Wacht tot de volledige DOM geladen is
document.addEventListener("DOMContentLoaded", function() {
  // 1. Interactie: 'Ontdek meer'-knop
  const ontdekMeerBtn = document.getElementById("ontdek-meer-btn");
  const extraInfoBox = document.getElementById("extra-info");

  if (ontdekMeerBtn && extraInfoBox) {
    ontdekMeerBtn.addEventListener("click", () => {
      extraInfoBox.classList.toggle("hidden");

      const isZichtbaar = !extraInfoBox.classList.contains("hidden");
      ontdekMeerBtn.setAttribute("aria-expanded", String(isZichtbaar));
      ontdekMeerBtn.textContent = isZichtbaar ? "Verberg extra info" : "Ontdek meer";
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

    statusVeld.textContent = `${aangevinktAantal} van ${totaal} klaar`;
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
  herstelChecklist();
  updateChecklistTeller();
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