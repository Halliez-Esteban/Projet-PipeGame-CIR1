#include "plomber.h"
#include"piles.h"
int main() {
    srand(time(NULL));
    int k = 0;
    Game game;
    game.size = SIZE;
    game.points = 0;

    Pipe* pipe1;
    pipe1 = (Pipe*)malloc(sizeof(Pipe));
    pipe1->direction[0] = 0;
    pipe1->direction[1] = 0;
    pipe1->direction[2] = 1;
    pipe1->direction[3] = 0;
    pipe1->x = 0;
    pipe1->y = 0;

    Pipe* pipe2;
    pipe2 = (Pipe*)malloc(sizeof(Pipe));
    pipe2->direction[UP] = 1;
    // Initialisation des autres membres de pipe2
    pipe2->direction[DOWN] = 0;
    pipe2->direction[LEFT] = 0;
    pipe2->direction[RIGHT] = 1;
    pipe2->x = 0;
    pipe2->y = 1;


    Pipe* pipe3;
    pipe3 = (Pipe*)malloc(sizeof(Pipe));
    pipe3->direction[UP] = 1;
    // Initialisation des autres membres de pipe3
    pipe3->direction[DOWN] = 0;
    pipe3->direction[LEFT] = 1;
    pipe3->direction[RIGHT] = 0;
    pipe3->x = 1;
    pipe3->y = 1;

    Pipe* pipe4;
    pipe4 = (Pipe*)malloc(sizeof(Pipe));
    pipe4->direction[UP] = 0;
    // Initialisation des autres membres de pipe4
    pipe4->direction[DOWN] = 1;
    pipe4->direction[LEFT] = 0;
    pipe4->direction[RIGHT] = 0;
    pipe4->x = 1;
    pipe4->y = 0;
    // Assignation des pointeurs dans testgame.tab
    testgame.tab[0][0] = pipe1;
    testgame.tab[0][1] = pipe2;
    testgame.tab[1][1] = pipe3;
    testgame.tab[1][0] = pipe4;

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

    SolveGame(testgame);

    // Libération de la mémoire

    return 0;
}
