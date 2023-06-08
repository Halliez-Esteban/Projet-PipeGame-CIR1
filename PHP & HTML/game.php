<!DOCTYPE html>
<html lang="fr">
    <head>
        <meta charset="utf-8">
        <title>MayneKraft 2.0</title>
        <link href = "CSS/game.css" rel="stylesheet">
        <script src="demo.js" defer></script>
    </head>
    <?php if (isset($error)): ?>
        <div class="error"><?php echo $error; ?></div>
    <?php endif; ?>
    <?php
	    require("conn_bdd.php");
	    session_start();
        $conn=mysqli_connect($servername, $username, $password, $database);

        if (!$conn) {
            echo "Erreur de connexion".mysqli_connect_errno();
            die();
        }
    ?>

    <body>
        <header>
            <a href="game.php"><img id="Titre" src="pictures/maynekraft_2.0.png" alt="Titre"></a>
            
            <div id="nav">
            <nav>
                <ul>
                    <li><a class="accueil" href="accueil.php">HOME</a></li>
                    <li><a class="score" href="score.php">SCORE</a></li>
                    <li><a class="theme" href="editor.php">EDITOR</a> </li>
                    <?php
                    if(isset($_SESSION["login"])){
                        echo'<li><a class="login" href="logout.php">LOGOUT</a></li>';
                    }
                    else{
                        echo'<li><a class="login" href="login_form.php">LOGIN</a></li>';
                    }
                    ?>
                    <li><a class="who" href="about.php">ABOUT US</a></li>
                </ul>
            </nav>  
            </div>
        </header>

        <main>
        <div class="gameselect">
            <form method="post" action="">
                <input type="submit" name="levelsAdmin" id="levelA" value="Choose in Game Levels">
                <input type="submit" name="levelsCommunity" id="levelC" value="Choose in Community Levels">
                <input type="submit" name="levelsRandom" id="levelR" value="Play a random Game">
            </form>
        <?php
        $gameready=false;
            /* si l'utilisateur a choisit de prendre un niveau dans la base de données des niveaux officiels*/
            
            if(isset($_POST["levelsAdmin"])){
                    echo "<div id='test'>";
                    echo "<form method='post' action=''>";
                    echo "<input type='submit' name='easy' id='easy' value='Easy (5x5)'>";
                    echo "<input type='submit' name='medium' id='medium' value='Medium (7x7)'>";
                    echo "<input type='submit' name='hard' id='hard' value='Hard (9x9)'>";
                    echo "</form>";
                    echo "</div>";
                    setcookie("mode", "admin", time()+3600, "/");
            }
                if(isset($_POST["easy"])) $difficulty="easy";
                if(isset($_POST["medium"])) $difficulty="medium";
                if(isset($_POST["hard"])) $difficulty="hard";

            if(isset($difficulty) && (isset($_COOKIE["mode"]) && $_COOKIE["mode"]=="admin")){
                $requete="SELECT * FROM levels WHERE difficulty = '$difficulty'"; //récupération des niveaux admins
                $resultat=$conn->query($requete);
                if(mysqli_num_rows($resultat) > 0){
                    echo "<div id='test'>";
                    while($row = mysqli_fetch_assoc($resultat)){
                        echo "<div id='test'>";
                        echo "<form method='post' action=''>";
                        echo "<input type='submit' name='level' id='level' value='".$row["lvl_id"]."'>";
                        echo "</form>";
                        echo "<br>";
                        echo "</div>";
                    }
                    echo "</div>";
                }
                else{
                    echo "Aucun niveau n'a été trouvé";
                }

                if(isset($_POST["level"])){
                    $file=fopen("Plomber.txt");
                    if($file){
                        fwrite($file, $row["grid"]);
                }
            }
        }

        /* si l'utilisateur a choisit de prendre un niveau dans la base de données des niveaux de la communauté*/

        if(isset($_POST["levelsCommunity"])){
                echo "<div id='test'>";
                echo "<form method='post' action=''>";
                echo "<input type='submit' name='easy' id='easy' value='Easy (5x5)'>";
                echo "<input type='submit' name='medium' id='medium' value='Medium (7x7)'>";
                echo "<input type='submit' name='hard' id='hard' value='Hard (9x9)'>";
                echo "</form>";
                echo "</div>";
                setcookie("mode", "community", time()+3600, "/");

        }
            if(isset($_POST["easy"])) $difficulty="easy";
            if(isset($_POST["medium"])) $difficulty="medium";
            if(isset($_POST["hard"])) $difficulty="hard";
            
        if(isset($difficulty) &&(isset($_COOKIE["mode"]) && $_COOKIE["mode"]=="community")){
            $requete="SELECT * FROM user_made_lvls WHERE difficulty = '$difficulty'"; //récupération des niveaux admins
            $resultat =$conn->query($requete);
            if(mysqli_num_rows($resultat) > 0){
                echo "<div id='test'>";
                while($row = mysqli_fetch_assoc($resultat)){
                    echo "<div id='test'>";
                    echo "<form method='post' action=''>";
                    echo "<input type='submit' name='level' id='level' value='".$row["id"]."'>";
                    echo "</form>";
                    echo "<br>";
                    echo "</div>";

                }
                echo "</div>";
                
            }
            else{
                echo "Aucun niveau n'a été trouvé";
            }
        }
        if(isset($_POST["level"])){
            $requete="SELECT * FROM user_made_lvls WHERE id='".$_POST["level"]."'";
            $resultat=$conn->query($requete);
            if(mysqli_num_rows($resultat) > 0){
                /* on écrit dans le Plumber.txt la grid du niveau <choisi></choisi>*/
                $row = mysqli_fetch_assoc($resultat);
                $file=fopen("Plomber.txt","w");
                if(!$file){
                    echo "Erreur d'ouverture du fichier";
                }
                else{
                    fwrite($file,$row["grid"]);
                    fclose($file);
                    $gameready=true;
                }
        }
    }



        /* si l'utilisateur a choisit de prendre un niveau aléatoire*/    
            if(isset($_POST["levelsRandom"])){
                echo "<div id='test'>";
                echo "<form method='post' action=''>";
                echo "<input type='submit' name='easy' id='easy' value='Easy (5x5)'>";
                echo "<input type='submit' name='medium' id='medium' value='Medium (7x7)'>";
                echo "<input type='submit' name='hard' id='hard' value='Hard (9x9)'>";
                echo "</form>";
                echo "</div>";
                setcookie("mode", "random", time()+3600, "/");
            }
                
                

                if(isset($_POST["easy"]) && (isset($_COOKIE["mode"]) && $_COOKIE["mode"]="random")){
                    $size=5;
                    exec("exe_files\\generation_easy.exe");
                    $gameready=true;
                }
                if(isset($_POST["medium"])&& (isset($_COOKIE["mode"]) && $_COOKIE["mode"]="random")){
                    $size=7;
                    exec("exe_files\\generation_medium.exe");
                    $gameready=true;
                }
                if(isset($_POST["hard"])&& (isset($_COOKIE["mode"]) && $_COOKIE["mode"]="random")){
                    echo "test";
                    $size=9;
                    exec("exe_files\\generation_hard.exe");
                    $gameready=true;
                } 

                if($gameready){
                    header("Location: game.php");
                }
            ?>
            <video id="background-video" autoplay loop muted>
                <source src="pictures/Background_video.mp4" type="video/mp4">
            </video>
            </div>
        </main>


        <footer>
        <div class="reseaux">
            <h2>Social Networks</h2>
            <ul>
                <li><a class = "insta" href="#" >INSTAGRAM<img id ="logo2" src="https://cdn.glitch.global/37d376e5-d19b-4c81-9ccf-ab1b2f553e00/5ca4860a5d32fb0b9e2ac5a8-instagram.png?v=1668501430681" alt="Logo_Insta"> </a></li>
                <li><a class = "youtube" href = "#">YOUTUBE<img id="logo3" src ="https://cdn.glitch.global/37d376e5-d19b-4c81-9ccf-ab1b2f553e00/5ca487bf5d32fb0b9e2ac5ac-youtube.png?v=1669106839387" alt="Logo_Youtube"></a></li>
                <li><a class="twitter" href = "#">TWITTER<img id="logo4" src = "https://cdn.glitch.global/37d376e5-d19b-4c81-9ccf-ab1b2f553e00/5ca487595d32fb0b9e2ac5aa-twitter.png?v=1669107190949" alt="Logo_Twitter"></a></li>
            </ul>
        </div>
        <div class="contacter">
            <h2>Contact us</h2>
            <ul>
                <li><p>E-mail :  MayneKraft.corp@gmail.com</p></li>
                <li><p>phone number : 0652184050</p></li>
                <li><a href="">Contact form</a></li>
            </ul>
        </div>
        <div class="legal">
            <h2>Legal Notice</h2>
            <ul>
                <li><a href="#">Terms and Conditions of Use</a></li>
                <li><a href="#">General Terms and Conditions of Sale</a></li>
                <li><a href="#">Privacy Policy</a></li>
            </ul>
        </div>
        </footer>
    </body>
</html>