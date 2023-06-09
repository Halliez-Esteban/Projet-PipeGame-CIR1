
<!DOCTYPE html>
<?php 
require("conn_bdd.php");
        session_start();
        $conn=mysqli_connect($servername, $username, $password, $database);

        if (!$conn) {
            echo "Erreur de connexion".mysqli_connect_errno();
            die();
        }
?>
        <html lang="fr">
    <head>
        <meta charset="utf-8">
        <link href="CSS/score.css" rel="stylesheet">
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
            <center>
                <div id="table">
                    <h3>Scoreboard</h3>
                    <table>
                        <tr>
                            <th>Level</th>
                            <th>Highscore</th>
                            <th>Username</th>
                        </tr>
                        <?php
                    $reqSQL = "SELECT score,lvl,user FROM scores ORDER BY lvl ASC, score DESC";
                        $resultat=$conn->query($reqSQL);
                        if(!$resultat){
                            echo"Erreur de requête SQL";
                            die();}
                        if(mysqli_num_rows($resultat) > 0){
                            while($row = mysqli_fetch_assoc($resultat)){
                                echo"<tr>";
                                echo"<td class='case'>".$row["lvl"]."</td>";
                                echo"<td class='case'>".$row["score"]."</td>";
                                $reqSQL2 = "SELECT name FROM users WHERE id = ".$row["user"];
                                $resultat2=$conn->query($reqSQL2);
                                $row2 = $resultat2->fetch_assoc();
                                echo "<td class='case'>".$row2["name"]."</td>";
                                echo"</tr>";
                            }
                        }
                        ?>
                    </table>
                </div>
            </center>
            <video id="background-video" autoplay loop muted>
                <source src="pictures/Background_video.mp4" type="video/mp4">
            </video>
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