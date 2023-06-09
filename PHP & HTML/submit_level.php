<?php
session_start();
require("conn_bdd.php");
if(isset($_POST["submit"])&& isset($_POST["grid"])){
        $grid = $_POST["grid"];
        if(strlen($grid) == 25){
            exec("Is_Game_End_Easy.exe");
            $file=fopen("Coord.txt","r");
            $char=fgetc($file);
            if($char==1){
                exec("Melange_Easy.exe");
                $reqSQL = "INSERT INTO user_made_lvls VALUES(id, 'easy', ?, ?)";
                $req = $conn->prepare($reqSQL);
                $req->execute(array($_SESSION["id"], $grid));
                header("Location:accueil.php");
            }else{
                header("Location:editor.php");
            }
        }
        else{
            if(strlen($grid) == 49){
                exec("Is_Game_End_Medium.exe");
                $file=fopen("Coord.txt","r");
                $char=fgetc($file);
                    if($char== 1){
                    exec("Melange_Medium.exe");
                    $reqSQL = "INSERT INTO user_made_lvls VALUES(id, 'medium', ?, ?)";
                    $req = $conn->prepare($reqSQL);
                    $req->execute(array($_SESSION["id"], $grid));
                    header("Location:accueil.php");
                }else{
                    header("Location:editor.php");
                }
            }
            else{
                exec("Is_Game_End_Hard.exe");
                $file=fopen("Coord.txt","r");
                $char=fgetc($file);
                    if($char==1){
                    exec("Melange_Hard.exe");
                    $reqSQL = "INSERT INTO user_made_lvls VALUES(id, 'hard', ?, ?)";
                    $req = $conn->prepare($reqSQL);
                    $req->execute(array($_SESSION["id"], $grid));
                    header("Location:accueil.php");
                }else{
                    header("Location:editor.php");
                }
            }   
        }
    }
    else{
        header("Location:editor.php");
    }

?>