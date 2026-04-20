let select = document.querySelector(".selectFlavor");
let option = document.createElement("option");

fetch('./src/getFlavors.php')
    .then(res => res.text())
    .then(data => {
        data = data.replaceAll("\"", "");
        data = data.replaceAll("[", "");
        data = data.replaceAll("]", "");
        option.innerHTML = data;
        select.appendChild(option);
    });
