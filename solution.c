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