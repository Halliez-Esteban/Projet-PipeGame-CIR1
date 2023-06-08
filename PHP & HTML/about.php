<!DOCTYPE html>
<html lang="fr">
    <head>
        <meta charset="utf-8">
        <link href="CSS/about.css" rel="stylesheet">
        <title>MayneKraft 2.0</title>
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
            <h1>Le scooby gang</h1>
            <div class="box">
                    <div class="card">
                        <div class="card-inner">
                            <div class="front">
                                <img src="pictures/Robin.jpeg" class="pic">
                            </div>
                            <div class="back">
                                <img src="pictures/velma.png" class="pic">
                            </div>
                        </div>
                    <h2>"La moissoneuse bat le blé, l'hélicoptère bat l'avoine"<br> Robin, 2023</h2>
                    </div>
                <div class="card">
                    <div class="card-inner">
                        <div class="front">
                            <img src="pictures/Yesi.jpeg" class="pic">  
                        </div>
                        <div class="back">
                            <img src="pictures/scooby.png" class="pic">
                        </div>
                    </div>
                    <h2>"Groupe de racistes"<br>Yesi, 2023 </h2>
                </div>
                <div class="card">
                    <div class="card-inner">
                        <div class="front">
                            <img src="pictures/Sacha.jpeg" class="pic">
                        </div>
                        <div class="back">
                            <img src="pictures/shaggy.png" class="pic">
                        </div>
                    </div>
                    <h2>"Ne jamais croire toutes les citations d'Internet"<br>Jules César</h2>
                </div>
                <div class="card">
                    <div class="card-inner">
                        <div class="front">
                            <img src="pictures/Esteban.jpeg" class="pic">
                        </div>
                        <div class="back">
                            <img src="pictures/fred.png" class="pic">
                        </div>
                    </div>
                    <h2>"Qui pisse au vent se rince les dents"<br>Esteban</h2>
                </div>
                <div class="card">
                    <div class="card-inner">
                        <div class="front">
                            <img src="pictures/Anthony.jpeg" class="pic">
                        </div>
                        <div class="back">
                            <img src="pictures/daphne.png" class="pic">
                        </div>
                    </div>
                    <h2>"Si le chien aboie, alors il n'est pas assez cuit" <br>Anthony, 2023</h2>
                </div>
                <div class="card">
                    <div class="card-inner">
                        <div class="front">
                            <img src="pictures/Cyriaque.jpeg" class="pic">
                        </div>
                        <div class="back">
                            <img src="pictures/notch.png" class="pic">
                        </div>
                    </div>
                    <h2>"Vous êtes des gens mauvais mais moi je suis un gens bon" <br>Cyriaque</h2>
                </div>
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