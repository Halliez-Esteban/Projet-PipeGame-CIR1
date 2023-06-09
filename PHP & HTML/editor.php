<?php
session_start();
if(!isset($_SESSION["name"])){
    header("Location:login_form.php");
}
?>
<!DOCTYPE html>
<html lang="fr">
    <head>
        <meta charset="utf-8">
        <link href="CSS/Style_global.css" rel="stylesheet">
        <link href="CSS/edit.css" rel="stylesheet">
        <title>Game Editor</title>
        <script src="editor.js" defer></script>
    </head>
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
            <div class="grids" id="gridcontain">
            <div id="grid5" hidden>
                <a class="case entry" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case exit" hidden></a>
            </div>
            <div id="grid7" hidden>
                <a class="case entry" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case exit" hidden></a>
            </div>
            <div id="grid9" hidden>
                <a class="case entry" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case" hidden></a>
                <a class="case exit" hidden></a>
            </div>
            </div>
            <div class="tools">
                <div>Choose a grid type</div>
                <button id="b5x5">5x5</button>
                <button id="b7x7">7x7</button>
                <button id="b9x9">9x9</button>
                <button id="rotate">Change to 'Rotating'</button>
                <button id="cancel">Stop placing</button>
                <br><br>
                <div>Add a tile</div>
                <br>
                <div>Rails</div>
                <button id="rastraight"><img src="pictures/rail_droit.png"></button>
                <button id="raturn"><img src="pictures/rail_courbe_1.png"></button>
                <br><br>
                <div>Water</div>
                <button id="wstraight"><img src="pictures/eau_droit_plein.png"></button>
                <button id="wturn"><img src="pictures/eau_courbe_plein.png"></button>
                <br><br>
                <div>Redstone</div>
                <button id="restraight"><img src="pictures/redstone_droit_plein.png"></button>
                <button id="return"><img src="pictures/redstone_courbe_plein.png"></button>
                <br><br>
                <button id="clear">Delete all tiles placed</button>
                <br><br>
                <form action="submit_level.php" method="post">
                    <input id="gridInput" type="text" name="grid" hidden>
                    <input id="submit" type="submit" name="submit" value="Submit your level" disabled>
                </form>
            </div>
        </main>
        <footer>
            <div class="reseaux">
                <h2>Social Networks</h2>
                <ul>
                    <li><a class = "insta" href="https://www.instagram.com/ferrari/?next=%2F&hl=fr" >INSTAGRAM<img id ="logo2" src="https://cdn.glitch.global/37d376e5-d19b-4c81-9ccf-ab1b2f553e00/5ca4860a5d32fb0b9e2ac5a8-instagram.png?v=1668501430681" alt="Logo_Insta"> </a></li>
                    <li><a class = "youtube" href = "https://www.youtube.com/user/ferrariworld">YOUTUBE<img id="logo3" src ="https://cdn.glitch.global/37d376e5-d19b-4c81-9ccf-ab1b2f553e00/5ca487bf5d32fb0b9e2ac5ac-youtube.png?v=1669106839387" alt="Logo_Youtube"></a></li>
                    <li><a class="twitter" href = "https://twitter.com/Ferrari">TWITTER<img id="logo4" src = "https://cdn.glitch.global/37d376e5-d19b-4c81-9ccf-ab1b2f553e00/5ca487595d32fb0b9e2ac5aa-twitter.png?v=1669107190949" alt="Logo_Twitter"></a></li>
                </ul>
            </div>
            <div class="contacter">
                <h2>Contact us</h2>
                <ul>
                    <li><p>E-mail :  MayneKraft.corp@gmail.com</p></li>
                    <li><p>phone number : 0650184350</p></li>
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