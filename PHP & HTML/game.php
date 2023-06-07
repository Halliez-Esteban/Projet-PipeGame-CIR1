<!DOCTYPE html>
<html lang="fr">
    <head>
        <meta charset="utf-8">
        <link href="CSS/game.css" rel="stylesheet">
        <title>MayneKraft 2.0</title>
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

        /* on utilisera ici mysqli car le dévelopeur de cette partie est plus à l'aise avec mysqli qu'avec PDO */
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
        <section class="game">
                <img src="pictures/redrail.png" class="railentry" alt="railentry">
                <img src="pictures/redrail.png" class="railentry" alt="railentry">
                <div class="demogrid">
                    <a class="case"><img src="pictures/rail_courbe.png" class="rotate1"></a>
                    <a class="case"><img src="pictures/rail_droit.png"></a>
                    <a class="case"><img src="pictures/rail_courbe.png" class="rotate3"></a>
                    <a class="case"><img src="pictures/rail_courbe.png" class="rotate1"></a>
                    <a class="case"><img src="pictures/rail_courbe.png" class="rotate2"></a>
                    <a class="case"><img src="pictures/rail_courbe.png" class="rotate3"></a>
                    <a class="case"><img src="pictures/rail_droit.png"></a>
                    <a class="case"><img src="pictures/rail_droit.png"></a>
                    <a class="case"><img src="pictures/rail_courbe.png" class="rotate1"></a>
                    <a class="case"><img src="pictures/rail_droit.png"></a>
                    <a class="case"><img src="pictures/rail_courbe.png"></a>
                    <a class="case"><img src="pictures/rail_droit.png" class="rotate3"></a>
                    <a class="case"><img src="pictures/rail_courbe.png"class="rotate2"></a>
                    <a class="case"><img src="pictures/rail_droit.png"></a>
                    <a class="case"><img src="pictures/rail_droit.png"></a>
                    <a class="case"><img src="pictures/rail_droit.png" class="rotate1"></a>
                    <a class="case"><img src="pictures/rail_courbe.png" class="rotate3"></a>
                    <a class="case"><img src="pictures/rail_courbe.png" class="rotate1"></a>
                    <a class="case"><img src="pictures/rail_courbe.png" class="rotate2"></a>
                    <a class="case"><img src="pictures/rail_courbe.png"></a>
                    <a class="case"><img src="pictures/rail_courbe.png" class="rotate1"></a>
                    <a class="case"><img src="pictures/rail_droit.png"></a>
                    <a class="case"><img src="pictures/rail_droit.png" class="rotate1"></a>
                    <a class="case"><img src="pictures/rail_droit.png"></a>
                    <a class="case"><img src="pictures/rail_droit.png"></a>
                </div>
                <img src="pictures/portail.png" class="exit" alt="entry">
            </section>
            <?php 
                if(isset($size)){
                    echo "<div id='test'>";
                    for($i=0;$i<(($size*$size));$i++){
                        echo $tab[$i];
                        echo " ";
                        if(($i+1)%$size==0){
                            echo "<br>";
                        }
                    }
                    echo "</div>";
                    
                }
            ?>

            <section class="menu">
                <form method="post" action="">
                    <legend>Chronometer</legend>
                    <div id="chrono">
                        <span id="timer">0:0:0:0</span>
                    </div>

                    <legend>Number of tiles rotated</legend>
                    <div id="nbrota">
                    </div>

                    <input type="submit" name="reset" id="reset" value="RESET"/>
                    <input type="submit" name="newgame" id="newgame" value="NEW GAME"/>
                    <button id="demoverif" onclick="return false">SOLVE</button>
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