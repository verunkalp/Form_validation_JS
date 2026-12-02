//kontrola čísel a speciálních znaků v hesle
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formular");

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const numbs = /\d/;
        const specialChars = /[^a-zA-Z0-9\u00C0-\u024F\s]/;
        const heslo = document.getElementById("heslo").value;

        if (!numbs.test(heslo) || !specialChars.test(heslo)) {
            e.preventDefault();
            alert("heslo nesplňuje podmínky")
        } else {
            window.location.href = "index3.html";
        }
    })
})