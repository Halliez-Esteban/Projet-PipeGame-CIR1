<?php
    session_start();
?>
<!DOCTYPE html>
<html lang="fr">

    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width,initial-scale=1.0" />
        <link href = "CSS/accueil.css" rel="stylesheet">  
        <title>MayneKraft 2.0</title>
    </head>
    <body>
        <header>
        <a href="game.php" id="Titre"><img src="pictures/maynekraft_2.0.png" alt="Titre"></a>
        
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
        </header>
        <main>
            <a href="game.php" id="Titre"><img src="pictures/maynekraft_2.0.png" alt="Titre"></a>
            <?php
            if (isset($_SESSION["login"])){
                echo "<img src='pictures/advancement.png' id='advancement-image'>";
                echo"<img src='pictures/creeper.jpeg' id='creeper'>";
                echo "<p class='hello'>You are connected !</p>";
                echo "<p class='hello1'>Welcome ".$_SESSION["name"]." !</p>";
                echo "<a href='game.php' class='play'>Play</a>";
                echo "<a href='logout.php' class='log'>Log out here</a>";
            }

            else{
                echo "<a href='login_form.php' class='log'>Login</a>";
                echo "<a href='form.php' id='signin' class='signin'>Sign in</a>";
                echo "<a href='game.php' class='guest'>Play as a guest</a>";
            }
            ?>

            <img src="pictures/bg-image.jpg" id="background-image" alt="bg-image">
            <video id="background-video" autoplay loop muted>
                <source src="pictures/Background_video.mp4" type="video/mp4">
            </video>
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