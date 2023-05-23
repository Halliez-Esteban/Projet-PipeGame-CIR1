<?php
session_start();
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
            <div id="nav">
            <nav>
                <ul>
                    <li><a class="accueil" href="accueil.php">HOME</a></li>
                    <li><a class="score" href="score.php">SCORE</a></li>
                    <li><a class="theme" href="theme.php">THEME</a> </li>
                    <li><a class="login" href="login_form.php">MY ACCOUNT</a></li>
                    <li><a class="who" href="who.html">ABOUT US</a></li>
                </ul>
            </nav>  
            </div>
        </header>
        <main>
            <div class="grid8" hidden>
                <div class="case" id="c8-1-1" hidden>1</div>
                <div class="case" id="c8-1-2" hidden>2</div>
                <div class="case" id="c8-1-3" hidden>3</div>
                <div class="case" id="c8-1-4" hidden>4</div>
                <div class="case" id="c8-1-5" hidden>5</div>
                <div class="case" id="c8-1-6" hidden>6</div>
                <div class="case" id="c8-1-7" hidden>7</div>
                <div class="case" id="c8-1-8" hidden>8</div>
                <div class="case" id="c8-2-1" hidden>9</div>
                <div class="case" id="c8-2-2" hidden>10</div>
                <div class="case" id="c8-2-3" hidden>11</div>
                <div class="case" id="c8-2-4" hidden>12</div>
                <div class="case" id="c8-2-5" hidden>13</div>
                <div class="case" id="c8-2-6" hidden>14</div>
                <div class="case" id="c8-2-7" hidden>15</div>
                <div class="case" id="c8-2-8" hidden>16</div>
                <div class="case" id="c8-3-1" hidden>17</div>
                <div class="case" id="c8-3-2" hidden>18</div>
                <div class="case" id="c8-3-3" hidden>19</div>
                <div class="case" id="c8-3-4" hidden>20</div>
                <div class="case" id="c8-3-5" hidden>21</div>
                <div class="case" id="c8-3-6" hidden>22</div>
                <div class="case" id="c8-3-7" hidden>23</div>
                <div class="case" id="c8-3-8" hidden>24</div>
                <div class="case" id="c8-4-1" hidden>25</div>
                <div class="case" id="c8-4-2" hidden>26</div>
                <div class="case" id="c8-4-3" hidden>27</div>
                <div class="case" id="c8-4-4" hidden>28</div>
                <div class="case" id="c8-4-5" hidden>29</div>
                <div class="case" id="c8-4-6" hidden>30</div>
                <div class="case" id="c8-4-7" hidden>31</div>
                <div class="case" id="c8-4-8" hidden>32</div>
                <div class="case" id="c8-5-1" hidden>33</div>
                <div class="case" id="c8-5-2" hidden>34</div>
                <div class="case" id="c8-5-3" hidden>35</div>
                <div class="case" id="c8-5-4" hidden>36</div>
                <div class="case" id="c8-5-5" hidden>37</div>
                <div class="case" id="c8-5-6" hidden>38</div>
                <div class="case" id="c8-5-7" hidden>39</div>
                <div class="case" id="c8-5-8" hidden>40</div>
                <div class="case" id="c8-6-1" hidden>41</div>
                <div class="case" id="c8-6-2" hidden>42</div>
                <div class="case" id="c8-6-3" hidden>43</div>
                <div class="case" id="c8-6-4" hidden>44</div>
                <div class="case" id="c8-6-5" hidden>45</div>
                <div class="case" id="c8-6-6" hidden>46</div>
                <div class="case" id="c8-6-7" hidden>47</div>
                <div class="case" id="c8-6-8" hidden>48</div>
                <div class="case" id="c8-7-1" hidden>49</div>
                <div class="case" id="c8-7-2" hidden>50</div>
                <div class="case" id="c8-7-3" hidden>51</div>
                <div class="case" id="c8-7-4" hidden>52</div>
                <div class="case" id="c8-7-5" hidden>53</div>
                <div class="case" id="c8-7-6" hidden>54</div>
                <div class="case" id="c8-7-7" hidden>55</div>
                <div class="case" id="c8-7-8" hidden>56</div>
                <div class="case" id="c8-8-1" hidden>57</div>
                <div class="case" id="c8-8-2" hidden>58</div>
                <div class="case" id="c8-8-3" hidden>59</div>
                <div class="case" id="c8-8-4" hidden>60</div>
                <div class="case" id="c8-8-5" hidden>61</div>
                <div class="case" id="c8-8-6" hidden>62</div>
                <div class="case" id="c8-8-7" hidden>63</div>
                <div class="case" id="c8-8-8" hidden>64</div>
            </div>
            <div class="grid15" hidden>
                <div class="case" id="c15-1-1" hidden>1</div>
                <div class="case" id="c15-1-2" hidden>2</div>
                <div class="case" id="c15-1-3" hidden>3</div>
                <div class="case" id="c15-1-4" hidden>4</div>
                <div class="case" id="c15-1-5" hidden>5</div>
                <div class="case" id="c15-1-6" hidden>6</div>
                <div class="case" id="c15-1-7" hidden>7</div>
                <div class="case" id="c15-1-8" hidden>8</div>
                <div class="case" id="c15-1-9" hidden>9</div>
                <div class="case" id="c15-1-10" hidden>10</div>
                <div class="case" id="c15-1-11" hidden>11</div>
                <div class="case" id="c15-1-12" hidden>12</div>
                <div class="case" id="c15-1-13" hidden>13</div>
                <div class="case" id="c15-1-14" hidden>14</div>
                <div class="case" id="c15-1-15" hidden>15</div>
                <div class="case" id="c15-2-1" hidden>16</div>
                <div class="case" id="c15-2-2" hidden>17</div>
                <div class="case" id="c15-2-3" hidden>18</div>
                <div class="case" id="c15-2-4" hidden>19</div>
                <div class="case" id="c15-2-5" hidden>20</div>
                <div class="case" id="c15-2-6" hidden>21</div>
                <div class="case" id="c15-2-7" hidden>22</div>
                <div class="case" id="c15-2-8" hidden>23</div>
                <div class="case" id="c15-2-9" hidden>24</div>
                <div class="case" id="c15-2-10" hidden>25</div>
                <div class="case" id="c15-2-11" hidden>26</div>
                <div class="case" id="c15-2-12" hidden>27</div>
                <div class="case" id="c15-2-13" hidden>28</div>
                <div class="case" id="c15-2-14" hidden>29</div>
                <div class="case" id="c15-2-15" hidden>30</div>
            </div>
            <div class="grid20" hidden>
                <div class="case" id="c20-1-1" hidden>1</div>
                <div class="case" id="c20-1-2" hidden>2</div>
                <div class="case" id="c20-1-3" hidden>3</div>
                <div class="case" id="c20-1-4" hidden>4</div>
                <div class="case" id="c20-1-5" hidden>5</div>
                <div class="case" id="c20-1-6" hidden>6</div>
                <div class="case" id="c20-1-7" hidden>7</div>
                <div class="case" id="c20-1-8" hidden>8</div>
                <div class="case" id="c20-1-9" hidden>9</div>
                <div class="case" id="c20-1-10" hidden>10</div>
                <div class="case" id="c20-1-11" hidden>11</div>
                <div class="case" id="c20-1-12" hidden>12</div>
                <div class="case" id="c20-1-13" hidden>13</div>
                <div class="case" id="c20-1-14" hidden>14</div>
                <div class="case" id="c20-1-15" hidden>15</div>
                <div class="case" id="c20-1-16" hidden>16</div>
                <div class="case" id="c20-1-17" hidden>17</div>
                <div class="case" id="c20-1-18" hidden>18</div>
                <div class="case" id="c20-1-19" hidden>19</div>
                <div class="case" id="c20-1-20" hidden>20</div>
            </div>
            <div>Choose a grid type</div>
            <button id="8x8">8x8</button>
            <button id="15x15">15x15</button>
            <button id="20x20">20x20</button>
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
                    <li><p>E-mail :  Ferrari.corp@gmail.com</p></li>
                    <li><p>phone number : 0650184350</p></li>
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