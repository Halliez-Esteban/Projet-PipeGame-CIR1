<!DOCTYPE html>
<html lang="fr">
    <head>
        <meta charset="utf-8">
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
                    <?php
                    
                    ?>
                
        </main>