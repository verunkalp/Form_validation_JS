//kontrola shodnosti 2 hesel
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formular");

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const heslo = document.getElementById("heslo").value;
        const hesloZnovu = document.getElementById("heslo-znovu").value;

        if (heslo !== hesloZnovu) {
            e.preventDefault();
            alert("Zadaná hesla se neshodují");
        } else {
            window.location.href = "index4.html";
        }
    })
});
