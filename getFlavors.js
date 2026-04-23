let select = document.querySelectorAll(".selectFlavor");

fetch('./src/getFlavors.php')
    .then(res => res.json())
    .then(data => {
        data.forEach(flavor => {
            let option = document.createElement("option");
            option.textContent = flavor;
            option.value = flavor;
            select[0].appendChild(option);
            select[1].appendChild(option.cloneNode(true));
        });
    });