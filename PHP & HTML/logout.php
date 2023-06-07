<?php
    require("conn_bdd.php");
    // Sélection de la table "client"
    $table = 'users';
    $query = "SELECT * FROM $table";
    $stmt = $conn->prepare($query);
    $stmt->execute();
    session_start();
    session_destroy(); //et on détruit la session actuelle
    header("Location:accueil.php");
?>