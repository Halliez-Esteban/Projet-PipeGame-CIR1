#include "plomber.h"
int main() {
    srand(time(NULL));
    int k = 0;
    Game testgame=InitGame();

    while (SolveGame(&testgame) != true) {
        free(&testgame);
        testgame = InitGame();
    }
    //IsGameSolved(&testgame);
    return EXIT_SUCCESS;
}
