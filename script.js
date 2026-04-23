function ukryj() {
    document.querySelector(".buttonUkryj").style.display = "none";
    document.querySelector(".tableDostepnosc").style.display = "none";
}

function prepareJSON(tablica) {
    const moce = ["9mg", "12mg", "18mg", "20mg"];
    let json = {
        "9mg": [],
        "12mg": [],
        "18mg": [],
        "20mg": []
    };
    let index = 0;
    for (let i = 0; i < moce.length; i++) {
        for (let j = 0; j < 3; j++) {
            json[moce[i]].push(tablica[index] || 0);
            index++;
        }
    }
    return json;
}

let smak = document.querySelectorAll(".selectFlavor")[1].value;
document.querySelectorAll(".selectFlavor")[1].style.display = "none";
document.querySelector(".zapiszStan").style.display = "none";
document.querySelector(".tableSprzedaz").style.display = "none";

async function edytuj() {
    document.querySelector(".tableSprzedaz").style.display = "";
    document.querySelector(".br").innerHTML = "<br><br>";
    let container = document.querySelector(".containerKonto");
    container.innerHTML = "Edytuj Stan";
    document.querySelectorAll(".selectFlavor")[1].style.display = "";
    document.querySelector(".zapiszStan").style.display = "";

    let tabela = document.querySelector(".tableSprzedaz");

    // pobieranie stanu z bazy

    if (!smak) smak = "Multiwitamina"
    const response = await fetch(`./src/getStock.php?nazwa=${smak}`);
    const dane = await response.json();

    if (dane.error) {
        for (let i = 0; i <= 4; i++) {
            for (let j = 0; j <= 3; j++) {
                let cell = tabela.querySelector("#idCellSprzedaz" + (i + 1) + "_" + (j + 1));
                if (cell) {
                    cell.innerHTML = "0 szt.";
                }
            }
        }
        return;
    }

    const moce = ["9mg", "12mg", "18mg", "20mg"];
    for (let i = 0; i <= 4; i++) {
        for (let j = 0; j <= 3; j++) {
            let cell = tabela.querySelector("#idCellSprzedaz" + (i + 1) + "_" + (j + 1));
            if (cell) {
                let ilosc = (dane[moce[i]] && dane[moce[i]][j] !== undefined) ? dane[moce[i]][j] : 0;
                cell.innerHTML = ilosc + " szt.";
            }
        }
    }
}

function edytujStan(idKomorki, e) {
    if (e)
        e.preventDefault();
    let komorka = document.getElementById("idCellSprzedaz" + idKomorki);
    let val = parseInt(komorka.innerHTML) || 0;
    if (e && val > 0)
        val = val - 1;
    if (!e)
        val = val + 1;
    komorka.innerHTML = val + " szt.";
}

let tabela = document.querySelector(".tableSprzedaz");
for (let i = 1; i <= 4; i++) {
    for (let j = 1; j <= 3; j++) {
        let cell = tabela.querySelector("#idCellSprzedaz" + i + "_" + j);
        if (cell) {
            cell.addEventListener("contextmenu", function (e) {
                edytujStan(cell.getAttribute("id").replace("idCellSprzedaz", ""), e);
            });
        }
    }
}

function refresh() {
    smak = document.querySelectorAll(".selectFlavor")[1].value;
    edytuj();
}

async function zapiszStan() {
    let licznikTablica = 0;
    let tabela = document.querySelector(".tableSprzedaz");
    let tablica = [];
    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 3; j++) {
            let cell = tabela.querySelector("#idCellSprzedaz" + (i + 1) + "_" + (j + 1));
            tablica[licznikTablica] = parseInt(cell.innerHTML);
            licznikTablica++;
        }
    }
    let json = prepareJSON(tablica);

    const response = await fetch(`./src/changeStock.php?nazwa=${smak}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(json)
    });

    const dane = await response.json();
    tabela.style.display = "none";
    document.querySelector(".zapiszStan").style.display = "none";
    document.querySelector(".containerKonto").innerHTML = "";
    document.querySelectorAll(".selectFlavor")[1].style.display = "none";
}

document.querySelectorAll(".selectFlavor")[1].addEventListener("change", function () {
    refresh();
});