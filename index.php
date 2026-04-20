<!DOCTYPE html>
<html lang="pl-PL">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="./style.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap" rel="stylesheet">
    <title>Liquidsy</title>
</head>
<body>
    <div class="container c1">
        <div class="title"><h1>Cennik</h1></div>
        <div class="body">   
            <table class="tableCennik"></table>
        </div>
    </div>
    <div class="container c2">
        <div class="title"><h1>Sprawdź dostępność</h1></div>
        <div class="body">
            Wybierz smak:
            <select class="selectFlavor">
            </select>
            <button>Sprawdź</button>
        </div>
    </div>
    <div class="container c3">
        <div class="title"><h1>Twoje konto</h1></div>
        <button class="buttonLogowanie sprzedaz">Sprzedaż</button>
        <div class="body">
            Sprzedane:
            <table class="tableSprzedaz"></table>
        </div>
        <button class="buttonLogowanie">Zaloguj się</button>
        <button class="buttonLogowanie">Wyloguj się</button>
        <button class="buttonLogowanie">Statystyki</button>
        
    </div>

    <script src="./getFlavors.js"></script>
    <script src="./createTable.js"></script>
</body>
</html>