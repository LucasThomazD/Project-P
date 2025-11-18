<?php
header("Content-Type: application/json");

echo json_encode([
    ["nome" => "Python", "nivel" => "Avançado"],
    ["nome" => "C++", "nivel" => "Intermediário"],
    ["nome" => "VBA", "nivel" => "Avançado"],
    ["nome" => "Excel", "nivel" => "Avançado"]
]);
