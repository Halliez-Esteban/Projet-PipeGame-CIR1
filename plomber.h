#pragma once

#include <stdio.h>
#include <stdlib.h>
#include <time.h>
#include <string.h>
#include <locale.h>
#include <stdbool.h>
#include <math.h> 
#include"piles.h"
#define RIGHT 1
#define UP 0
#define LEFT 3
#define DOWN 2
#define test 2
//#define easy 8
// #define intermediate 15
// #define hard 20
#ifdef test
#define SIZE 2
#endif
#ifdef easy
#define SIZE 8
#endif
#ifdef intermediate
#define SIZE 15
#endif
#ifdef hard
#define SIZE 20
#endif


/*-------------------------------------------------------------------------------------------*/
/*----------------------------------Définition des types-------------------------------------*/
/*-------------------------------------------------------------------------------------------*/

//Création de la structure tuyau
typedef struct pipe {
    int direction[4]; //Position 0: up; 1: right; 2: down; 3:left 
    int x; //Coordonnées du Pipe dans le niveau
    int y;
    int nbr_sorties;
}Pipe;


//Création de la structure jeu
typedef struct game {
	int size; //Taille de la grille de niveau
#ifdef easy
	struct pipe* tab[8][8];
#endif
#ifdef intermediate
	struct pipe* tab[15][15];
#endif
#ifdef hard
	struct pipe* tab[20][20];
#endif
#ifdef test
	struct pipe* tab[2][2];
#endif
	struct pipe* begin; //Coordonnées du premier tuyau
	struct pipe* end; //Coordonnées du dernier tuyau
	int points;
}Game;





/*-------------------------------------------------------------------------------------------*/
/*--------------------------------Définition des fonctions-----------------------------------*/
/*-------------------------------------------------------------------------------------------*/

void turn(Pipe* t);
//void solution(Pipe* tab[], Pipe first);
Pipe* InitPipe();
Game InitGame();
/*
bool isConnected(int side, Pipe* tuyau, Pipe* tab[]);
bool isAtValidPlace(Pipe tuyau, Pipe* tab[]);
bool isGameEnd(Pipe* tab[]);
bool solveGame(Game* game);
bool solveGameDFS(Pipe * current, Pipe * tab[]);
*/
void turn(Pipe* t);
Pipe* InitPipe();
Pipe* InitBeginEnd();
Game InitGame();
bool ConnectedPipe(Pipe* currentPipe, Pipe* previousPipe);
bool isCorner(Pipe* pipe);
void TakeNextPipe(Pipe* currentPipe, Pipe* previousPipe, Game* game);
void SolveGame(Game* game);