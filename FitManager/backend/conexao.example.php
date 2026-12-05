<?php
// Modelo de configuração do banco de dados.
// Copie este arquivo para "conexao.php" e preencha os dados do seu ambiente.
// Nunca envie o arquivo conexao.php para o GitHub.

$host = "localhost";
$banco = "fitmanager";
$usuario = "SEU_USUARIO_MYSQL";
$senha = "SUA_SENHA_MYSQL";

try {
    $pdo = new PDO(
        "mysql:host=$host;dbname=$banco;charset=utf8mb4",
        $usuario,
        $senha
    );

    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
} catch (PDOException $erro) {
    error_log($erro->getMessage());
    http_response_code(500);
    die("Não foi possível conectar ao banco de dados.");
}
