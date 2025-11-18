<?php
header("Content-Type: application/json");

echo json_encode([
    ["nome" => "Desenvolvimento Web", "instituicao" => "Udemy", "ano" => 2024],
    ["nome" => "Python Avançado", "instituicao" => "Alura", "ano" => 2025]
]);
