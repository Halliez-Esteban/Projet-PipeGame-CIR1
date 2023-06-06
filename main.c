#include "plomber.h"
void main() {
    srand(time(NULL));
    Game game = InitValidGame();
    //IsGameSolved(&game);
    printf("Test");
#ifdef test
    char tab[2][2];
#endif
#ifdef easy
    char tab[5][5];
#endif
#ifdef intermediate
    char tab[7][7];
#endif
#ifdef hard
    char tab[9][9];
#endif
    for (int i = 0; i < sqrt(game.size); i++) {
        for (int j = 0; j < sqrt(game.size); j++) {
            if (game.tab[i][j]->direction[UP] == 1 && game.tab[i][j]->direction[RIGHT] == 0 && game.tab[i][j]->direction[DOWN] == 0 && game.tab[i][j]->direction[LEFT] == 0) { //Pipe d'entrée/sortie vers le haut
                tab[i][j] = 'A';
            }
            if (game.tab[i][j]->direction[UP] == 0 && game.tab[i][j]->direction[RIGHT] == 1 && game.tab[i][j]->direction[DOWN] == 0 && game.tab[i][j]->direction[LEFT] == 0) { //Pipe d'entrée/sortie vers la droite
                tab[i][j] = 'B';
            }
            if (game.tab[i][j]->direction[UP] == 0 && game.tab[i][j]->direction[RIGHT] == 0 && game.tab[i][j]->direction[DOWN] == 1 && game.tab[i][j]->direction[LEFT] == 0) { //Pipe d'entrée/sortie vers le bas
                tab[i][j] = 'C';
            }
            if (game.tab[i][j]->direction[UP] == 0 && game.tab[i][j]->direction[RIGHT] == 0 && game.tab[i][j]->direction[DOWN] == 0 && game.tab[i][j]->direction[LEFT] == 1) { //Pipe d'entrée/sortie vers la gauche
                tab[i][j] = 'D';
            }
            if (game.tab[i][j]->direction[UP] == 0 && game.tab[i][j]->direction[RIGHT] == 1 && game.tab[i][j]->direction[DOWN] == 0 && game.tab[i][j]->direction[LEFT] == 1) { //Pipe horizontale
                tab[i][j] = 'E';
            }
            if (game.tab[i][j]->direction[UP] == 1 && game.tab[i][j]->direction[RIGHT] == 0 && game.tab[i][j]->direction[DOWN] == 1 && game.tab[i][j]->direction[LEFT] == 0) { //Pipe verticale
                tab[i][j] = 'F';
            }
            if (game.tab[i][j]->direction[UP] == 1 && game.tab[i][j]->direction[RIGHT] == 1 && game.tab[i][j]->direction[DOWN] == 0 && game.tab[i][j]->direction[LEFT] == 0) { //Pipe coude haut droit
                tab[i][j] = 'G';
            }
            if (game.tab[i][j]->direction[UP] == 0 && game.tab[i][j]->direction[RIGHT] == 1 && game.tab[i][j]->direction[DOWN] == 1 && game.tab[i][j]->direction[LEFT] == 0) { //Pipe coude bas droit
                tab[i][j] = 'H';
            }
            if (game.tab[i][j]->direction[UP] == 0 && game.tab[i][j]->direction[RIGHT] == 0 && game.tab[i][j]->direction[DOWN] == 1 && game.tab[i][j]->direction[LEFT] == 1) { //Pipe coude bas gauche
                tab[i][j] = 'I';
            }
            if (game.tab[i][j]->direction[UP] == 1 && game.tab[i][j]->direction[RIGHT] == 0 && game.tab[i][j]->direction[DOWN] == 0 && game.tab[i][j]->direction[LEFT] == 1) { //Pipe coude haut gauche
                tab[i][j] = 'J';
            }
        }
    }
    printf("\n");
    for (int i = 0; i < sqrt(game.size); i++) {
        for (int j = 0; j < sqrt(game.size); j++) {
            printf("|%c", tab[i][j]);
        }
        printf("|\n");
    }

    //errno_t err;
    //FILE** path = "C:\\MAMP\\htdocs\\PHP & HTML\\Plumber.txt";
    //FILE* file = "Plumber.txt";
    //err= fopen_s(path,file, "wt");
    //fwrite(game.tab, 1, game.size * sizeof(Pipe), err);
    //fclose(err);
}