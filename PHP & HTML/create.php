<?php
    session_start();
    require("conn_bdd.php");
    $conn=mysqli_connect($servername, $username, $password, $database);
    if (!$conn) {
            echo "Erreur de connexion".mysqli_connect_errno();
            die();
    }
    if(isset($_POST["create"])){       
        $name = valider_donnees($_POST["name"]);
        $passwd = valider_donnees($_POST["passwd"]);
        $verif_passwd = valider_donnees($_POST["verifpass"]);

        $request="SELECT * FROM users";
        $result = $conn->query($request);

        while($row = mysqli_fetch_assoc($result)){
            if($name == $row["name"]){
            $errors[]="Your name already exists, try again."; 
            }
        }
        if(strlen($name)>24){
            $errors[]="your name is too long, please try again.";
        }
    
        if (!preg_match('/^[a-zA-Z0-9\s]+$/', $name)){
            $errors[]="your name is not valid, please try again.";
        }   
        if(($passwd === $verif_passwd)&&(empty($errors))){
            $passwd = password_hash($passwd,PASSWORD_DEFAULT);
            $reqSQL="INSERT INTO users(name,passwd,last_lvl_reached) VALUES ('$name','$passwd', 1)";
            $req = $conn->query($reqSQL);
            $_SESSION["name"]=$_POST['name'];
            $_SESSION["id"]=$row["id"];
            $_SESSION["last_lvl_reached"]=$row["last_lvl_reached"];        
            header("Location:accueil.php");
        }
        else{
            echo"The passwords doesn't match, please try again.";
        }
    }
    else{
            header("Location:form.php");
    }


?>