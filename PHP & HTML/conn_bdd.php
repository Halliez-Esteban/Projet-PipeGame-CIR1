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

    function readPipe($size){
        $tab=[];
        $j=0;
        $nb_character=($size*$size)+$size+3;
        for($i=0;$i<$nb_character;$i++){
            $file=fopen("C:\\MAMP\\htdocs\\projet-final-CIR1-master\\PHP & HTML\\Plomber.txt","r");
            if($file){
                fseek($file,$i);
                $char=fgetc($file);
                if($char!=="\n" && $char!=="\r" && $char!==" "){
                    $tab[$j]=$char;
                    fclose($file);
                    $j++;

                }
        }
           else{
               echo "Erreur dans l'ouverture du fichier, merci de vérifier que le fichier Plomber.txt est bien présent dans ce chemin";
           }
        }
        return($tab);
    }
    
    
    ?>