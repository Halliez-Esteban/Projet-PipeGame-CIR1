#include "plomber.h"
int main() {
    srand(time(NULL));
    int k = 0;
    Game game;
    game.size = SIZE;
    game.points = 0;

    // Création des tuyaux
    Pipe* pipe1 = (Pipe*)malloc(sizeof(Pipe));
    pipe1->direction[0] = 0;
    pipe1->direction[1] = 0;
    pipe1->direction[2] = 1;
    pipe1->direction[3] = 0;
    pipe1->x = 0;
    pipe1->y = 0;

    Pipe* pipe2 = (Pipe*)malloc(sizeof(Pipe));
    pipe2->direction[0] = 1;
    pipe2->direction[1] = 1;
    pipe2->direction[2] = 0;
    pipe2->direction[3] = 0;
    pipe2->x = 0;
    pipe2->y = 1;

    Pipe* pipe3 = (Pipe*)malloc(sizeof(Pipe));
    pipe3->direction[0] = 1;
    pipe3->direction[1] = 1;
    pipe3->direction[2] = 0;
    pipe3->direction[3] = 0;
    pipe3->x = 1;
    pipe3->y = 1;

    Pipe* pipe4 = (Pipe*)malloc(sizeof(Pipe));
    pipe4->direction[0] = 0;
    pipe4->direction[1] = 0;
    pipe4->direction[2] = 1;
    pipe4->direction[3] = 0;
    pipe4->x = 1;
    pipe4->y = 0;

    // Assignation des tuyaux à la grille
    game.tab[0][0] = pipe1;
    game.tab[0][1] = pipe2;
    game.tab[1][1] = pipe3;
    game.tab[1][0] = pipe4;

    // Assignation des tuyaux de début et de fin
    game.begin = pipe1;
    game.begin->previous[UP] = NULL;
    game.begin->previous[RIGHT] = NULL;
    game.begin->previous[DOWN] = NULL;
    game.begin->previous[LEFT] = NULL;
    game.end = pipe4;
    game.end->previous[UP] = NULL;
    game.end->previous[RIGHT] = NULL;
    game.end->previous[DOWN] = NULL;
    game.end->previous[LEFT] = NULL;

    if (solveGame(&game)) {
        printf("Le jeu a ete resolu avec succes!\n");
    }
    else {
        printf("Aucune solution trouvée pour le jeu.\n");
    }

    // Libération de la mémoire

    return 0;
}
