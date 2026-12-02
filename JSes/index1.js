//jmeno a prijmeni má na začátku velké písmeno
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formular");

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("jmeno").value.trim();
        const surname = document.getElementById("prijmeni").value.trim();

        const capitalLetter = /^\p{Lu}/u;

        if (!capitalLetter.test(name) || !capitalLetter.test(surname)) {
            e.preventDefault();
            alert("Jméno i příjmení musí začínat velkým písmenem.");
        } else {
            window.location.href = "index2.html";
        }

    })
})
