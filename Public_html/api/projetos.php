<?php
header("Content-Type: application/json");

echo json_encode([
    ["titulo" => "Sistema de Orçamentos", "descricao" => "Sistema criado para automatizar análises de planilhas."],
    ["titulo" => "Aplicação em C++", "descricao" => "Integração com Excel via COM."]
]);
