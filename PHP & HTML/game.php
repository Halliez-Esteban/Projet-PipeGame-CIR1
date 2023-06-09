<!DOCTYPE html>
<html lang="fr">
    <head>
        <meta charset="utf-8">
        <title>MayneKraft 2.0</title>
        <script src="demo.js" defer></script>
        <link rel="stylesheet" type="text/css" href="CSS/game.css">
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
                    if(!isset($_COOKIE["nbcoup"])) setcookie("nbcoup","0",time()+3600*7*24);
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
        <?php
        $nbcoup=0;
        if(!isset($_POST["level"]) && !isset($_COOKIE["difficulty"]) && !isset($_POST["mode"])){
            echo'
        <section class="selection">
        <div class="gameselect">
            <form method="post" action="">
                <input type="submit" name="levelsAdmin" id="levelA" value="Choose in Game Levels">
                <input type="submit" name="levelsCommunity" id="levelC" value="Choose in Community Levels">
                <input type="submit" name="levelsRandom" id="levelR" value="Play a random Game">
            </form>
        </div>';       
        

        $gameready=false;
            /* si l'utilisateur a choisit de prendre un niveau dans la base de données des niveaux officiels*/
            
        if(isset($_POST["levelsAdmin"])){
                echo "<div id='test'>";
                echo "<form method='post' action=''>";
                echo "<input type='submit' name='easy' id='easy' value='Easy (5x5)'>";
                echo "<input type='submit' name='medium' id='medium' value='Medium (7x7)'>";
                echo "<input type='submit' name='hard' id='hard' value='Hard (9x9)'>";
                echo "</form>";
                echo '</div>';
                setcookie("mode", "admin", time()+3600, "/");
        }
        if(isset($_POST["easy"])) {
            $difficulty="easy";
            setcookie("difficulty", "easy", time()+3600*24*7);
        }

        if(isset($_POST["medium"])) {
            $difficulty="medium";
            setcookie("difficulty", "medium", time()+3600*24*7);
        }
        if(isset($_POST["hard"])) {
            $difficulty="hard";
            setcookie("difficulty", "hard", time()+3600*24*7);
        }


        if(isset($difficulty) && (isset($_COOKIE["mode"]) && $_COOKIE["mode"]=="admin")){
            $requete="SELECT * FROM levels WHERE difficulty = '$difficulty'"; //récupération des niveaux admins
            $resultat=$conn->query($requete);
            if(mysqli_num_rows($resultat) > 0){
                echo "<div id='test'>";
                while($row = mysqli_fetch_assoc($resultat)){
                    echo "<form method='post' action=''>";
                    echo "<input type='submit' name='level' id='level' value='".$row["lvl_id"]."'>";
                    echo "</form>";
                    echo "<br>";
                }
                echo '</div>';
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
                setcookie("mode", "community", time()+3600, "/");
                echo '</div>';
        }

        if(isset($_POST["easy"])){
            $difficulty="easy";
            setcookie("difficulty", "easy", time()+3600*24*7);
        }
        if(isset($_POST["medium"])){
            $difficulty="medium";
            setcookie("difficulty", "medium", time()+3600*24*7);
        }
        if(isset($_POST["hard"])) {
            $difficulty="hard";
            setcookie("difficulty", "hard", time()+3600*24*7);
        }
            
        if(isset($difficulty) &&(isset($_COOKIE["mode"]) && $_COOKIE["mode"]=="community")){
            $requete="SELECT * FROM user_made_lvls WHERE difficulty = '$difficulty'"; //récupération des niveaux admins
            $resultat =$conn->query($requete);
            if(mysqli_num_rows($resultat) > 0){
                echo "<div id='test'>";
                while($row = mysqli_fetch_assoc($resultat)){
                    echo "<form method='post' action=''>";
                    echo "<input type='submit' name='level' id='level' value='".$row["id"]."'>";
                    echo "</form>";
                    echo "<br>";

                }
                echo "</div>";
                
            }
            else{
                echo "Aucun niveau n'a été trouvé";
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
                
                

            if(isset($_POST["easy"]) && (isset($_COOKIE["mode"]) && $_COOKIE["mode"]=="random")){
                $size=5;
                exec("exe_files\\generation_easy.exe");

                $gameready=true;
                setcookie("difficulty", "easy", time()+3600*24*7);
                header("Refresh:0");


            }
            if(isset($_POST["medium"]) && (isset($_COOKIE["mode"]) && $_COOKIE["mode"]=="random")){
                $size=7;
                exec("exe_files\\generation_medium.exe");
                $gameready=true;
                setcookie("difficulty", "medium", time()+3600*24*7);
                header("Refresh:0");

            }
            if(isset($_POST["hard"]) && (isset($_COOKIE["mode"]) && $_COOKIE["mode"]=="random")){
                $size=9;
                exec("exe_files\\generation_hard.exe");
                setcookie("difficulty", "hard", time()+3600*24*7);
                header("Refresh:0");

            } 

            echo'
            <video id="background-video" autoplay loop muted>
                <source src="pictures/Background_video.mp4" type="video/mp4">
            </video>';
        }

            if(isset($_COOKIE["difficulty"]))
            {   
                if((isset($_COOKIE["mode"]) && ($_COOKIE["mode"]=="community" || $_COOKIE["mode"]=="admin"))){
                    $requete="SELECT * FROM user_made_lvls WHERE id='".$_POST["level"]."'";
                    $resultat=$conn->query($requete);
                    if(mysqli_num_rows($resultat) > 0){
                        /* on écrit dans le Plumber.txt la grid du niveau choisi*/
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
                echo '</section>';
                }
                echo"<section class='Game'>";
                if(isset($_COOKIE["difficulty"])){
                    if($_COOKIE["difficulty"]=="easy"){
                        $difficulty="Easy";
                        $size=5;
                        $decor="rail";

                    }
                    if($_COOKIE["difficulty"]=="medium"){
                        $difficulty="Medium";
                        $size=7;
                        $decor="redstone";

                    }
                    if($_COOKIE["difficulty"]=="hard"){
                        $difficulty="Hard";
                        $size=9;
                        $decor="eau";

                    }
                }
                $file=fopen("Plomber.txt","r");

                if(isset($size)){

                    $j=0;
                    //vérification victoire
                    exec("exe_files\\Is_Game_End_".$difficulty.".exe");
                    $file=fopen("Coord.txt","r");
                    $char=fgetc($file);

                    if($char=="1")
                    {
                        echo "<form class='form_victory' method='post' action=''>";
                        $score=($size**3)-$_COOKIE["nbcoup"];
                        echo "<h1>";
                        echo "</h1>";
                        echo "<h1>You win ! Score:".$score."</h1>
                             <input type='submit' name='back' id='back' value='Retour au lobby'>";
                             //on ajoute le score dans la table score de la bdd
                             $name=$_SESSION["name"];
                             $difficulty=$_COOKIE["difficulty"];
                            $requete="INSERT INTO score (user, score, difficulty) VALUES ('$name','$score','$difficulty')";
                            $resultat=$conn->query($requete);

                        if(isset($_POST['back'])){
                            setcookie("difficulty", "", time()-3600);
                            setcookie("mode", "", time()-3600);
                            setcookie("nbcoup","",time()-3600);
                            fclose($file);
                            header("Refresh:0");
                        }     
                        echo'</form>'; 
                    }
                     
                else
                    {  
                        if($size==5){
                            echo '<form method = "post" action="" class="form_game">';  
                        }
                        else if($size==7){
                            echo '<form method = "post" action="" class="form_game2">';  
                        }

                        else if($size==9){
                            echo '<form method = "post" action="" class="form_game3">';  
                        }
                        for($i=0;$i<($size*$size +2*$size);$i++)
                        {
                            $file=fopen("Plomber.txt","r");
                            fseek($file, $i);
                            $char=fgetc($file);
                            //affichage pour chaque type de tuyau
    
                            if($char=="A") echo "<button type='submit' class='case' name='button' value='".$j."'> <img src='pictures/".$decor."_droit_depart_fin_haut.png'> </button>";
                            if($char=="B") echo "<button type='submit' class='case' name='button' value='".$j."'> <img src='pictures/".$decor."_droit_depart_fin_droite.png'> </button>";
                            if($char=="C") echo "<button type='submit' class='case' name='button' value='".$j."'> <img src='pictures/".$decor."_droit_depart_fin_bas.png'> </button>";
                            if($char=="D") echo "<button type='submit' class='case' name='button' value='".$j."'> <img src='pictures/".$decor."_droit_depart_fin_gauche.png'> </button>";
                            if($char=="E") echo "<button type='submit' class='case' name='button' value='".$j."'> <img src='pictures/".$decor."_droit_horiz.png'> </button>";
                            if($char=="F") echo "<button type='submit' class='case' name='button' value='".$j."'> <img src='pictures/".$decor."_droit_verti.png'> </button>";
                            if($char=="G") echo "<button type='submit' class='case' name='button' value='".$j."'> <img src='pictures/".$decor."_courbe_1.png'> </button>";
                            if($char=="H") echo "<button type='submit' class='case' name='button' value='".$j."'> <img src='pictures/".$decor."_courbe_2.png'> </button>";
                            if($char=="I") echo "<button type='submit' class='case' name='button' value='".$j."'> <img src='pictures/".$decor."_courbe_3.png'> </button>";
                            if($char=="J") echo "<button type='submit' class='case' name='button' value='".$j."'> <img src='pictures/".$decor."_courbe_4.png'> </button>";
                            if($char=="A" || $char=="B" || $char=="C" || $char=="D" || $char=="E" || $char=="F" || $char=="G" || $char=="H" || $char=="I" || $char=="J") $j++;
                        }

                        fclose($file);
                        echo "</form>";
                        if(isset($_POST['button'])){
                            $nbcoup++;
                            $case=$_POST['button'];
                            $file=fopen("Coord.txt","w");
                            if(!$file){
                                echo "Erreur d'ouverture du fichier";
                            }
                            else{
                                $y=($case)%($size);
                                $x=floor($case/$size);
                                $coord=$x." ".$y;
                                fwrite($file,$coord);
                                fclose($file);
                                exec("exe_files\\Turn_".$difficulty.".exe");
                                setcookie("nbcoup",$_COOKIE["nbcoup"]+1,time()+3600*24*7);
                                header("Refresh:0");
                            }
                        }

                            echo'
                            <section class="menu">
                            <form method="post" action="">
                            
                            <legend>Number of tiles rotated</legend>
                            <div id="nbrota">';
                            echo $_COOKIE["nbcoup"];
                            echo '
                            </div>
                            <input type="submit" name="reset" id="reset" value="RESET"/>
                            <input type="submit" name="newgame" id="newgame" value="NEW GAME"/>
                            <button id="demoverif" onclick="return false">SOLVE</button>
                            </form>
                        
                            </section>
                            </section>';
                    }
                }
            }
            
                
            
            

        
                ?>
            </form>
            </section>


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