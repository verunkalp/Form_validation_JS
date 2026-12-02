//kontrola délky jména
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formular");

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("jmeno").value;

        if (name.length < 3) {
            e.preventDefault();
            alert("Zadejte validní české jméno");
        } else {
            window.location.href = "index1.html";
        }


    })
})

