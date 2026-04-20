<?php
    function connectTo_DB() {

        $env = [];

        $lines = file(__DIR__ . '/../.env', FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);

        foreach ($lines as $line) {
            $line = trim($line);

            if ($line === '' || str_starts_with($line, '#')) continue;

            [$key, $value] = explode('=', $line, 2);
            $env[$key] = $value;
        }

        $conn = new mysqli(
            $env['DB_HOST'],
            $env['DB_USER'],
            $env['DB_PASSWORD'],
            $env['DB_NAME']
        );

        if ($conn->connect_error) {
            die("Błąd połączenia: " . $conn->connect_error);
        }

        return $conn;
    }
?>