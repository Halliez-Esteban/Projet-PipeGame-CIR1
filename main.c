#include "plomber.h"
int main() {
    srand(time(NULL));
    Game game = InitValidGame();
    //IsGameSolved(&game);
    printf("Test");
    if (SolveGame(&game) == true) {
#ifdef test
        char tab[2][2];
#endif
#ifdef easy
        char tab[5][5];
#endif
#ifdef medium
        char tab[7][7];
#endif
#ifdef hard
        char tab[9][9];
#endif
        for (int i = 0; i < sqrt(game.size); i++) {
            for (int j = 0; j < sqrt(game.size); j++) {
                if (game.tab[i][j]->direction[UP] == 1 && game.tab[i][j]->direction[RIGHT] == 0 && game.tab[i][j]->direction[DOWN] == 0 && game.tab[i][j]->direction[LEFT] == 0) { //Pipe d'entrée/sortie vers le haut
                    tab[i][j] = 0;
                }
                if (game.tab[i][j]->direction[UP] == 0 && game.tab[i][j]->direction[RIGHT] == 1 && game.tab[i][j]->direction[DOWN] == 0 && game.tab[i][j]->direction[LEFT] == 0) { //Pipe d'entrée/sortie vers la droite
                    tab[i][j] = 1;
                }
                if (game.tab[i][j]->direction[UP] == 0 && game.tab[i][j]->direction[RIGHT] == 0 && game.tab[i][j]->direction[DOWN] == 1 && game.tab[i][j]->direction[LEFT] == 0) { //Pipe d'entrée/sortie vers le bas
                    tab[i][j] = 2;
                }
                if (game.tab[i][j]->direction[UP] == 0 && game.tab[i][j]->direction[RIGHT] == 0 && game.tab[i][j]->direction[DOWN] == 0 && game.tab[i][j]->direction[LEFT] == 1) { //Pipe d'entrée/sortie vers la gauche
                    tab[i][j] = 3;
                }
                if (game.tab[i][j]->direction[UP] == 1 && game.tab[i][j]->direction[RIGHT] == 0 && game.tab[i][j]->direction[DOWN] == 1 && game.tab[i][j]->direction[LEFT] == 0) { //Pipe horizontale
                    tab[i][j] = 4;
                }
                if (game.tab[i][j]->direction[UP] == 0 && game.tab[i][j]->direction[RIGHT] == 1 && game.tab[i][j]->direction[DOWN] == 0 && game.tab[i][j]->direction[LEFT] == 1) { //Pipe verticale
                    tab[i][j] = 5;
                }
                if (game.tab[i][j]->direction[UP] == 1 && game.tab[i][j]->direction[RIGHT] == 1 && game.tab[i][j]->direction[DOWN] == 0 && game.tab[i][j]->direction[LEFT] == 0) { //Pipe coude haut droit
                    tab[i][j] = 6;
                }
                if (game.tab[i][j]->direction[UP] == 0 && game.tab[i][j]->direction[RIGHT] == 1 && game.tab[i][j]->direction[DOWN] == 1 && game.tab[i][j]->direction[LEFT] == 0) { //Pipe coude bas droit
                    tab[i][j] = 7;
                }
                if (game.tab[i][j]->direction[UP] == 0 && game.tab[i][j]->direction[RIGHT] == 0 && game.tab[i][j]->direction[DOWN] == 1 && game.tab[i][j]->direction[LEFT] == 1) { //Pipe coude bas gauche
                    tab[i][j] = 8;
                }
                if (game.tab[i][j]->direction[UP] == 1 && game.tab[i][j]->direction[RIGHT] == 0 && game.tab[i][j]->direction[DOWN] == 0 && game.tab[i][j]->direction[LEFT] == 1) { //Pipe coude haut gauche
                    tab[i][j] = 9;
                }
            }
            for (int i = 0; i < sqrt(game.size); i++) {
                for (int j = 0; j < sqrt(game.size); j++) {
                    printf("%c", tab[i][j]);
                }
                printf("\n");
            }
        }
    }
    for (int i = 0; i < sqrt(game.size); i++) {
        for (int j = 0; j < sqrt(game.size); j++) {
            free(game.tab[i][j]);
        }
    }
    free(&game);

    return EXIT_SUCCESS;
}
