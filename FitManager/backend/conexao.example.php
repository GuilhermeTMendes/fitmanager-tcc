<?php
// Modelo de configuração do banco de dados.
// Copie este arquivo para "conexao.php" e preencha os dados do seu ambiente.
// Nunca envie o arquivo conexao.php para o GitHub.
// As exceções são tratadas pelo endpoint que inclui este arquivo.

$host = "localhost";
$banco = "fitmanager";
$usuario = "SEU_USUARIO_MYSQL";
$senha = "SUA_SENHA_MYSQL";

$pdo = new PDO(
    "mysql:host=$host;dbname=$banco;charset=utf8mb4",
    $usuario,
    $senha
);

$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
$pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
