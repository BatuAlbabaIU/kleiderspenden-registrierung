const donationType = document.getElementById("donationType");
const addressFields = document.getElementById("addressFields");
const donationForm = document.getElementById("donationForm");
const errorMessage = document.getElementById("errorMessage");
const confirmation = document.getElementById("confirmation");
const confirmationDetails = document.getElementById("confirmationDetails");
const registrationSection = document.getElementById("registrierung");

donationType.addEventListener("change", function () {
    if (this.value === "abholung") {
        addressFields.classList.remove("d-none");
    } else {
        addressFields.classList.add("d-none");
    }
});

donationForm.addEventListener("submit", function (event) {
    event.preventDefault();

    errorMessage.classList.add("d-none");
    errorMessage.textContent = "";

    const type = document.getElementById("donationType").value;
    const clothing = document.getElementById("clothingType").value;
    const crisis = document.getElementById("crisisRegion").value;

    let location = "Geschäftsstelle: Musterstraße 1, 80331 München";
    let typeText = "Übergabe an der Geschäftsstelle";

    const today = new Date();
    const officePrefix = "80";

    if (type === "abholung") {
        typeText = "Abholung durch Sammelfahrzeug";

        const street = document.getElementById("street").value.trim();
        const zip = document.getElementById("zip").value.trim();
        const city = document.getElementById("city").value.trim();

        if (!street || !zip || !city) {
            errorMessage.textContent = "Bitte füllen Sie alle Adressfelder aus.";
            errorMessage.classList.remove("d-none");
            return;
        }

        if (zip.length !== 5 || isNaN(zip)) {
            errorMessage.textContent = "Bitte geben Sie eine gültige fünfstellige Postleitzahl ein.";
            errorMessage.classList.remove("d-none");
            return;
        }

        if (zip.substring(0, 2) !== officePrefix) {
            errorMessage.textContent = "Die Adresse liegt nicht im Einzugsgebiet der Geschäftsstelle.";
            errorMessage.classList.remove("d-none");
            return;
        }

        location = `${street}, ${zip} ${city}`;
    }

    registrationSection.classList.add("d-none");

    confirmationDetails.innerHTML = `
        <ul class="list-group">
            <li class="list-group-item"><strong>Übergabeart:</strong> ${typeText}</li>
            <li class="list-group-item"><strong>Kleidungsart:</strong> ${clothing}</li>
            <li class="list-group-item"><strong>Krisengebiet:</strong> ${crisis}</li>
            <li class="list-group-item"><strong>Ort:</strong> ${location}</li>
            <li class="list-group-item"><strong>Datum:</strong> ${today.toLocaleDateString("de-DE")}</li>
            <li class="list-group-item"><strong>Uhrzeit:</strong> ${today.toLocaleTimeString("de-DE")}</li>
        </ul>
    `;

    confirmation.classList.remove("d-none");

    confirmation.scrollIntoView({
        behavior: "smooth"
    });
});