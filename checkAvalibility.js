const checkBtn = document.querySelector(".dostepnosc");
const selectFlavor = document.querySelector(".selectFlavor");

checkBtn.onclick = async () => {
    const smak = selectFlavor.value;
    document.querySelector(".tableDostepnosc").style.display = "none";

    const response = await fetch(`./src/getStock.php?nazwa=${smak}`);
    const stany = await response.json();

    if (stany.error) {
        alert("Błąd: " + stany.error);
        return;
    }

    renderTable(stany);
};

function renderTable(dane) {
    const table = document.querySelector(".tableDostepnosc");

    table.innerHTML = "";

    const pojemnosci = ["10ml", "30ml", "60ml"];
    const moce = ["9mg", "12mg", "18mg", "20mg"];

    let headerTr = document.createElement("tr");
    for (let j = 0; j <= pojemnosci.length; j++) {
        let td = document.createElement("td");
        if (j > 0) {
            td.className = "titleCell";
            td.innerText = pojemnosci[j - 1];
        }
        headerTr.appendChild(td);
    }
    table.appendChild(headerTr);

    moce.forEach(moc => {
        let tr = document.createElement("tr");

        let titleTd = document.createElement("td");
        titleTd.className = "titleCell";
        titleTd.innerText = moc;
        tr.appendChild(titleTd);

        for (let idx = 0; idx < pojemnosci.length; idx++) {
            let td = document.createElement("td");
            td.className = "normalCell";

            let ilosc = (dane[moc] && dane[moc][idx] !== undefined) ? dane[moc][idx] : 0;

            td.innerText = ilosc + " szt.";

            tr.appendChild(td);
        }
        table.appendChild(tr);
    });

    document.querySelector(".buttonUkryj").style.marginTop = "10px";
    document.querySelector(".buttonUkryj").style.display = "block";
    table.style.marginTop = "10px";
    table.style.display = "";
}