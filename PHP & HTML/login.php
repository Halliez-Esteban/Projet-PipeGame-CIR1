<?php
    session_start();
    require("conn_bdd.php");
    $conn=mysqli_connect($servername, $username, $password, $database);
    if (!$conn) {
            echo "Erreur de connexion".mysqli_connect_errno();
            die();
    }
    if(isset($_POST["submit"])){
        $name = valider_donnees($_POST["name"]);
        $passwd = valider_donnees($_POST["passwd"]);
        $reqSQL = "SELECT * FROM users WHERE name = '$name'" ;
        $req = $conn->query($reqSQL);

        while($row = mysqli_fetch_assoc($req)){
            if (password_verify($passwd,$row["passwd"])){ //on utilise la fonction "password verify" car le mot de passe est hashé dans la base de donnée. Cette fonction permet de comparer le mot de passe en clair et celui crypté
                // Stocker les informations de l'utilisateur en session
                $_SESSION["name"]=$_POST['name'];
                $_SESSION["id"]=$row["id"];
                $_SESSION["last_lvl_reached"]=$row["last_lvl_reached"];
            }
        else{
            echo"Name or password incorrect, please try again.";
        }
        }
        header("Location:accueil.php");
    }else{
        header("Location:login_form.php");
    }
?>
