#include "plomber.h"
/*bool isConnected(int side, Pipe* tuyau, Pipe* tab[])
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
*/

bool ConnectedPipe(Pipe* currentPipe, Pipe* previousPipe) {
    if ((currentPipe->direction[UP] == 1 && previousPipe->direction[DOWN] == 1) || (currentPipe->direction[RIGHT] == 1 && previousPipe->direction[LEFT] == 1) || (currentPipe->direction[DOWN] == 1 && previousPipe->direction[UP] == 1) || (currentPipe->direction[LEFT] == 1 && previousPipe->direction[RIGHT] == 1) ) {
        return true;
    }
    return false;
}

bool isCorner(Pipe* pipe) {
    if ((pipe->direction[0] == 1 && pipe->direction[1] == 1 && pipe->direction[2] == 0 && pipe->direction[3] == 0) || (pipe->direction[0] == 0 && pipe->direction[1] == 1 && pipe->direction[2] == 1 && pipe->direction[3] == 0) || (pipe->direction[0] == 0 && pipe->direction[1] == 0 && pipe->direction[2] == 1 && pipe->direction[3] == 1) || (pipe->direction[0] == 1 && pipe->direction[1] == 0 && pipe->direction[2] == 0 && pipe->direction[3] == 1)) {
        return true;
    }
    return false;
}

DoubleReturn* TakeNextPipe (Pipe* currentPipe, Pipe* previousPipe, Game* game){
    *previousPipe = *currentPipe;
    int x = currentPipe->x;
    int y = currentPipe->y;
    DoubleReturn* var = (DoubleReturn*)malloc(2 * sizeof(Pipe));
    if (var == NULL) {
        printf("Allocation échouée");
        return var;
    }
    if (currentPipe->direction[UP] == 1 && previousPipe->previous[UP]!=1 && y!=0) {
        currentPipe = game->tab[x][y-1];
        currentPipe->previous[2] = 1;
    }
    else if (currentPipe->direction[RIGHT] == 1 && previousPipe->previous[RIGHT] != 1 && (x != sqrt(game->size)-1)) {
        currentPipe = game->tab[x + 1][y];
        currentPipe->previous[3] = 1;
    }
    else if (currentPipe->direction[DOWN] == 1 && previousPipe->previous[DOWN] != 1 && (y != sqrt(game->size) - 1)) {
        currentPipe = game->tab[x][y + 1];
        currentPipe->previous[0] = 1;
    }
    else if (currentPipe->direction[LEFT] == 1 && previousPipe->previous[LEFT] != 1 && x != 0 ) {
        currentPipe = game->tab[x - 1][y];
        currentPipe->previous[1] = 1;
    }
    else {
        currentPipe->x = -1;
        var->previousPipe = previousPipe;
        var->currentPipe = currentPipe;
        return var;
    }
    
    var->previousPipe=previousPipe;
    var->currentPipe=currentPipe;
    return var;
}

/*
bool isAtValidPlace(Pipe tuyau, Pipe* tab[]) {
    if (isConnected(RIGHT, &tuyau, tab) && isConnected(LEFT, &tuyau, tab) && isConnected(UP, &tuyau, tab) && isConnected(DOWN, &tuyau, tab)) return true;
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
        if (current->direction[i]==1 && current->previous[i] == NULL) {
            // Si le tuyau est ouvert dans cette direction et le chemin précédent est libre
            Pipe* next = &tab[current->x][current->y];
            if (isConnected(i, next, tab)) {
                // Si le tuyau suivant est connecté
                current->previous[i] = next;
                next->previous[(i + 2) % 4] = current;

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
*/