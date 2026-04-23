let table = [document.querySelector(".tableCennik"), document.querySelector(".tableSprzedaz")];

let ceny = [7, 23, 40, 8, 25, 42, 10, 27, 45, 12, 35, 60];
let licznikCeny = 0;
let pojemnosci = ["10ml", "30ml", "60ml"];
licznikPojemnosci = 0;
let moce = ["9mg", "12mg", "18mg", "20mg"];
licznikMoce = 0;

for (let i = 0; i <= moce.length; i++) {
    let tr = document.createElement("tr");
    for (let j = 0; j <= pojemnosci.length; j++) {
        let td = document.createElement("td");
        if ((i == 0 || j == 0)) {
            td.setAttribute("class", "titleCell");
            if (i == 0 && j == 0) {
                td.setAttribute("class", "");
            }
            if (i == 0 && j >= 1) {
                td.innerHTML = "" + pojemnosci[licznikPojemnosci];
                licznikPojemnosci++;
            }
            if (j == 0 && i >= 1) {
                td.innerHTML = "" + moce[licznikMoce];
                licznikMoce++;
            }
        } else {
            td.setAttribute("class", "normalCell");
            td.innerHTML = "" + ceny[licznikCeny];
            licznikCeny++;
        }
        tr.appendChild(td);
    }
    table[0].appendChild(tr);
}

licznikCeny = 0;
licznikMoce = 0;
licznikPojemnosci = 0;
for (let i = 0; i <= moce.length; i++) {
    let tr = document.createElement("tr");
    for (let j = 0; j <= pojemnosci.length; j++) {
        let td = document.createElement("td");
        if ((i == 0 || j == 0)) {
            td.setAttribute("class", "titleCell");
            if (i == 0 && j == 0) {
                td.setAttribute("class", "");
            }
            if (i == 0 && j >= 1) {
                td.innerHTML = "" + pojemnosci[licznikPojemnosci];
                licznikPojemnosci++;
            }
            if (j == 0 && i >= 1) {
                td.innerHTML = "" + moce[licznikMoce];
                licznikMoce++;
            }
        } else {
            td.setAttribute("class", "normalCell");
            td.setAttribute("id", ("idCellSprzedaz" + i + "_" + j));
            td.setAttribute("onclick", ('edytujStan("' + i + "_" + j + '")'));
            td.innerHTML = "" + ceny[licznikCeny];
            licznikCeny++;
        }
        tr.appendChild(td);
    }
    table[1].appendChild(tr);
}