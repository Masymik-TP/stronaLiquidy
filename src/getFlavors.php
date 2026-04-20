<?php
include "./db_connection.php";
    $conn = connectTo_DB();

    header('Content-Type: application/json');

    $result = $conn->query("SELECT nazwa FROM smaki");

    $data = [];

    while ($row = $result->fetch_assoc()) {
        $data[] = $row["nazwa"];
    }

    echo json_encode($data);
?>