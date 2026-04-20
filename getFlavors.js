let select = document.querySelector(".selectFlavor");

fetch('./src/getFlavors.php')
    .then(res => res.json())
    .then(data => {
        data.forEach(flavor => {
            let option = document.createElement("option");
            option.textContent = flavor;
            option.value = flavor;
            select.appendChild(option);
        });
    });