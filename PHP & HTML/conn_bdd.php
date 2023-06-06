<?php
    $servername = "localhost";
    $username="root";
    $password="root";
    $database="bdd_projet_final";
    function valider_donnees($data){
        $data = trim($data);
        $data = stripslashes($data);
        $data = htmlspecialchars($data);
        return $data;
    }
    try{
        $conn = new PDO("mysql:host=$servername;dbname=$database", $username, $password);
        $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    }
    catch(Exception $e){
        die("Erreur :".$e->getMessage());
    }

    $conn=mysqli_connect($servername, $username, $password, $database);

    if (!$conn) {
        echo "Erreur de connexion".mysqli_connect_errno();
        die();
    }
    
    
    ?>