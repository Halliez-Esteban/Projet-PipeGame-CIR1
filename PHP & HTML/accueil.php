<?php
    session_start();
?>
<!DOCTYPE html>
<html lang="fr">

    <head>
        <meta charset="UTF-8">
        <link href = "CSS/accueil.css" rel="stylesheet">  
        <link href = "CSS/Style_global.css" rel="stylesheet">
        <title>MayneKraft 2.0</title>
        <script src="accueil.js" defer></script>
    </head>
    <body>
        <header>
        <a href="game.php" id="Titre"><img src="pictures/maynekraft_2.0.png" alt="Titre"></a>
        
        <nav>
            <ul>
                <li><a class="accueil" href="accueil.php">HOME</a></li>
                <li><a class="score" href="score.php">SCORE</a></li>
                <li><a class="theme" href="theme.php">THEME</a> </li>
                <li><a class="login" href="login_form.php">MY ACCOUNT</a></li>
                <li><a class="who" href="about.php">ABOUT US</a></li>
            </ul>
        </nav>  
        </header>
        <main>
<<<<<<< HEAD
            <audio autoplay="false" id="clic" src="pictures/clic_bouton.mp3"></audio>
            <?php
            if (isset($_SESSION["login"])){
                echo "<a href='logout.php' class='log' id='boutonout'>Log out here</a>";
=======
            <a href="game.php" id="Titre"><img src="pictures/maynekraft_2.0.png" alt="Titre"></a>
            <?php
            if (isset($_SESSION["login"])){
                echo "<a href='logout.php'>Log out here</a>";
>>>>>>> d6153ea81b0f1e45a6bea6b827d875d91558fbc1
            }

            else{
                echo "<a href='login_form.php' class='log' id='boutonin'>Login</a>";
            }
            ?>
<<<<<<< HEAD
            <a href="form.php" class="signin" id="boutonsign">No account ? Sign in </a>
            <a href="game.php" class="guest" id="boutonguest">Play as a guest (no data will be saved)</a>
            <video id="background-video" autoplay loop muted>
                <source src="pictures/Background_video.mp4" type="video/mp4">
            </video>
=======
            <a href="form.php" id="signin" class="signin">Sign in</a>
            <a href="game.php" class="guest">Play as a guest</a>

                <video id="background-video" autoplay loop muted>
                    <source src="pictures/Background_video.mp4" type="video/mp4">
                </video>
>>>>>>> d6153ea81b0f1e45a6bea6b827d875d91558fbc1
            <div>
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
                <li><a href="contact.html">Contact form</a></li>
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