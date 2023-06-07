<?php
    session_start();
    require("conn_bdd.php");
    if(isset($_POST["submit"])){
        $name = valider_donnees($_POST["name"]);
        $passwd = valider_donnees($_POST["passwd"]);
        $reqSQL = "SELECT * FROM users where name = ? AND passwd = ?";
        $req = $conn->prepare($reqSQL);
        $req->execute(array($name, $passwd));
        $result = $req->fetchAll(PDO::FETCH_ASSOC);

        if(!empty($result) && $result[0]["name"] == $name && password_verify($passwd, $result[0]["passwd"])){
            
            $_SESSION["login"] = true;
            $_SESSION["last_lvl"] = $result[0]["last_lvl_reached"];
            $_SESSION["name"] = $result[0]["name"];
            $_SESSION["id"] = $result[0]["id"];
            header("Location:accueil.php");
        }
        else{
            echo"Name or password incorrect, please try again.";
        }
    }else{
        header("Location:login_form.php");
    }
?>