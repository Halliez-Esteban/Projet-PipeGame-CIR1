<?php
    session_start();
    require("conn_bdd.php");
    if(isset($_POST["create"])){       
        $name = valider_donnees($_POST["name"]);
        $passwd = valider_donnees($_POST["passwd"]);
        $verif_passwd = valider_donnees($_POST["verifpass"]);

    if(strlen($name)>24){
        echo"your name is too long, please try again.";
    }
    else{
    if (preg_match('/^[a-zA-Z0-9\s]+$/', $name)){
        echo"your name is not valid, please try again.";
    }
    else{
    if($passwd === $verif_passwd){
        $reqSQL="INSERT INTO users(name,passwd,last_lvl_reached) VALUES (:user_name,:passwd,:lastlvlreached)";
        $req = $conn->prepare($reqSQL);
        $req->execute(array(':user_name'=>$name,':passwd'=>$passwd,':lastlvlreached'=>1));
        header("Location:game.php");
    }
    else{
        echo"The passwords doesn't match, please try again.";
    }
}
    }
}
else{
        header("Location:form.php");
    }


?>