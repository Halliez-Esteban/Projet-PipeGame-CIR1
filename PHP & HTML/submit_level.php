<?php
session_start();

if(isset($_POST["grid"]) && isset($_POST["diff"])){
    $grid = json_decode($_POST["grid"]);
    $difficulty = json_decode($_POST["diff"]);
    try{
        require("conn_bdd.php");

        $reqSQL = "INSERT INTO user_made_lvls VALUES(id, ?, ?, ?)";
        $req = $conn->prepare($reqSQL);
    
        $req->execute(array($difficulty, $_SESSION["id"], $grid));
        header("Location:accueil.php");
    }catch(Exception $e){
        die("Erreur :".$e->getMessage());
    }
}

?>