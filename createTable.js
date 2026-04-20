let table = document.querySelector(".tableCennik");

let ceny = [7, 23, 40, 8, 25, 42, 10, 27, 45, 12, 35, 60];
let licznikCeny = 0;
let pojemnosci = ["10ml", "30ml", "60ml"];
licznikPojemnosci = 0;
let moce = ["9mg", "12mg", "18mg", "20mg"];
licznikMoce = 0;

for (let i = 0; i < 5; i++) {
    let tr = document.createElement("tr");
    for (let j = 0; j < 4; j++) {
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
    table.appendChild(tr);
}