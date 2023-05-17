#include "plomber.h"
int main() {
    srand(time(NULL));
    int k = 0;
   

    if (solveGame(&testgame)) {
        printf("Le jeu a été résolu avec succès!\n");
    }
    else {
        printf("Aucune solution trouvée pour le jeu.\n");
    }

    // Libération de la mémoire
    free(pipe1);
    free(pipe2);
    free(pipe3);
    free(pipe4);

    return 0;
}
