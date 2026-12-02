//zaškrtnutí souhlasím z pomínkami
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formular");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const checkedBox = document.getElementById("podminky");

        if (!checkedBox.checked) {
            alert("zaškrtni tlačítko, tlačítko to tlačítko, ono za to může to je to tlačítko ale musíš ho zmáčknout, prytože když to neuděláš, tak by jsis přál, že by jsi ho zmáčknul a nikdy nepřemýšlel co to je a co to všechno znamená  zmáčkni to!!!!");
        } else {
            window.location.href = "baf.html";
        }

    })

    //tlačítkoooooo
    const sunBtn = document.getElementById("slunecni-tlacitko");
    const checkbox = document.getElementById("podminky");
    const btnText = sunBtn.querySelector(".sun-text");

    function syncButtonState() {
        const checked = checkbox.checked;
        sunBtn.classList.toggle("is-accepted", checked);
        sunBtn.setAttribute("aria-pressed", String(checked));
        btnText.textContent = checked ? "Souhlasím" : "Souhlasím s podmínkami";
    }

    sunBtn.addEventListener("click", () => {
        checkbox.checked = !checkbox.checked;
        checkbox.dispatchEvent(new Event("change", {bubbles: true}));
        syncButtonState();
    });

    checkbox.addEventListener("change", syncButtonState);
})