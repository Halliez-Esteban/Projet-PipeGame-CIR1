<?php
session_start();
require("conn_bdd.php");
if(isset($_POST["submit"])){
    if(isset($_POST["grid"])){
        $grid = $_POST["grid"];
        if(strlen($grid) == 25){
            $reqSQL = "INSERT INTO user_made_lvls VALUES(id, 'easy', ?, ?)";
            $req = $conn->prepare($reqSQL);
            $req->execute(array($_SESSION["id"], $grid));
            header("Location:accueil.php");
        }
        else{
            if(strlen($grid) == 49){
                $reqSQL = "INSERT INTO user_made_lvls VALUES(id, 'medium', ?, ?)";
                $req = $conn->prepare($reqSQL);
                $req->execute(array($_SESSION["id"], $grid));
                header("Location:accueil.php");
            }
            else{
                $reqSQL = "INSERT INTO user_made_lvls VALUES(id, 'hard', ?, ?)";
                $req = $conn->prepare($reqSQL);
                $req->execute(array($_SESSION["id"], $grid));
                header("Location:accueil.php");
            }
        }
    }
    else{
        header("Location:editor.php");
    }
}
?>