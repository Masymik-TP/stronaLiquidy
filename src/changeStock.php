<?php
include "./db_connection.php";
$conn = connectTo_DB();

header('Content-Type: application/json');

$nazwa = $_GET['nazwa'];

$input = file_get_contents("php://input");
$json = json_decode($input, true);

if ($json === null) {
    echo json_encode([
        "error" => "Niepoprawny JSON",
        "raw" => $input
    ]);
    exit;
}

$encoded = json_encode($json);

$update = $conn->prepare("UPDATE smaki SET dostepnosc = ? WHERE nazwa = ?");
$update->bind_param("ss", $encoded, $nazwa);
$update->execute();

echo json_encode(["status" => "ok"]);
?>