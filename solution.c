#include "plomber.h"

/// <summary>
/// Vérifie si un tuyau a une "fuite" sur un côté donné
/// </summary>
/// <param name="side">:côté vérifié </param>
/// <param name="tuyau">: tuyau testé</param>
/// <param name="tab">: tableau de jeu</param>
/// <returns></returns>
bool isConnected(int side, Pipe* tuyau, Pipe * tab[SIZE][SIZE])
{
    if (side > 3 || tuyau->x>SIZE-1 || tuyau->y > SIZE-1|| tuyau->x <0 || tuyau->y<0) {
        printf("Param error in 'is connected' function");
        return false;
    }
    switch (side) {
    case UP:
        if (tuyau->y == 0) {
            if (tuyau->direction[UP] == 0) return true;
            return false;
        }
        if (tuyau->direction[UP] == tab[tuyau->x][tuyau->y - 1]->direction[DOWN]) return true;
        break;
    case RIGHT:
        if (tuyau->x == SIZE-1) {
            if (tuyau->direction[RIGHT] == 0) return true;
            return false;
        }
        if (tuyau->direction[RIGHT] ==  tab[tuyau->x+1][tuyau->y]->direction[LEFT]) return true;
        break;
    case DOWN:
        if (tuyau->y == SIZE-1) {
            if (tuyau->direction[DOWN] == 0) return true;
            return false;
        }
        if (tuyau->direction[DOWN]== tab[tuyau->x][tuyau->y + 1]->direction[UP]) return true;
        break;
    case LEFT:
        if (tuyau->x == 0) {
            if (tuyau->direction[LEFT] == 0) return true;
            return false;
        }
        if (tuyau->direction[LEFT] == tab[tuyau->x-1][tuyau->y]->direction[RIGHT]) return true;
        break;
    }
    return false;
}

bool isAtValidPlace(Pipe tuyau, Pipe* tab[SIZE][SIZE]) {
    if (isConnected(UP, &tuyau, tab) && isConnected(RIGHT, &tuyau, tab) && isConnected(DOWN, &tuyau, tab) && isConnected(LEFT, &tuyau, tab)) return true;
    return false;
}
    

bool isGameEnd(Pipe * tab[SIZE][SIZE]) {
    for (int i = 0; i < SIZE; i++) {
        for (int j = 0; j < SIZE; j++) {
            if (!isAtValidPlace(*tab[i][j], tab)) return false;
        }
    }
    return true;
}
bool solveGameDFS(Pipe* current, Pipe* tab[SIZE][SIZE]) {
    if (isGameEnd(tab)) {
        // Le jeu est terminé, une solution a été trouvée
        return true;
    }

    // Vérifier toutes les directions possibles
    for (int i = 0; i < 4; i++) {
        if (current->direction[i] == 1 && current->previous[i] == NULL) {
            // Si le tuyau est ouvert dans cette direction et qu'on ne vient pas de là
            //on définit le next
            const int dx[] = { 0, 0, -1, 1 };  // Décalage horizontal pour chaque direction
            const int dy[] = { -1, 1, 0, 0 };  // Décalage vertical pour chaque direction
            int decalageX = dx[i];
            int decalageY = dy[i];
            switch (i) {
            case UP:
                if (current->y == 0) {
                    decalageX = 0;
                    decalageY = 0;
                    break;
                }
            case RIGHT:
                if (current->x == SIZE - 1) {
                    decalageX = 0;
                    decalageY = 0;
                    break;
                }
            case DOWN:
                if (current->y == SIZE - 1) {
                    decalageX = 0;
                    decalageY = 0;
                    break;
                }
            case LEFT:
                if (current->x == 0) {
                    decalageX = 0;
                    decalageY = 0;
                    break;
                }
            }
            Pipe* next = tab[current->x + decalageX][current->y + decalageY];

            if (!isConnected(i, current, tab)) {
                int k = 0;
                while (k < 4 && !isConnected(i, current, tab)) {
                    turn(next);
                    k++;
                }
                if (!isConnected(i, current, tab)) {
                    turn(current);
                    solveGameDFS(current, tab);
                }
            }
            next->previous[i] = current;
            solveGameDFS(next, tab);
        }
    }
    return false;
}

bool solveGame(Game* game) {
    // Appelle l'algorithme de résolution en profondeur (DFS)
    return solveGameDFS(game->begin, game->tab);
}