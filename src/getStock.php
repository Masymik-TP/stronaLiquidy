<?php
include "./db_connection.php";
$conn = connectTo_DB();

header('Content-Type: application/json');

$nazwa = $_GET['nazwa'];

$stmt = $conn->prepare("SELECT dostepnosc FROM smaki WHERE nazwa = ?");
$stmt->bind_param("s", $nazwa);
$stmt->execute();
$result = $stmt->get_result();

if ($row = $result->fetch_assoc()) {
    echo json_encode(json_decode($row["dostepnosc"]));
} else {
    echo json_encode(["error" => "Nie znaleziono smaku"]);
}
?>