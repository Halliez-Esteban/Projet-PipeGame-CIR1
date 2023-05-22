#pragma once

#include <stdio.h>
#include <stdlib.h>
#include <time.h>
#include <string.h>
#include <locale.h>
#include <stdbool.h>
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
typedef struct Pipe {
    int direction[4]; //Position 0: up; 1: right; 2: down; 3:left 
    int x; //Coordonnées du Pipe dans le niveau
    int y;
    struct Pipe* previous[4]; //[right, up, left,down] pointeur sur le précédent si le tuyau est ouvert a cet endroit, sinon NULL
    int nbr_sorties;
}Pipe;


//Création de la structure jeu
typedef struct game {
	int size; //Taille de la grille de niveau
#ifdef easy
	struct Pipe* tab[8][8];
#endif
#ifdef intermediate
	struct Pipe* tab[15][15];
#endif
#ifdef hard
	struct Pipe* tab[20][20];
#endif
#ifdef test
	struct Pipe* tab[2][2];
#endif
	Pipe* begin; //Coordonnées du premier tuyau
	Pipe* end; //Coordonnées du dernier tuyau
	int points;
}Game;





/*-------------------------------------------------------------------------------------------*/
/*--------------------------------Définition des fonctions-----------------------------------*/
/*-------------------------------------------------------------------------------------------*/

void turn(Pipe* t);
//void solution(Pipe* tab[], Pipe first);
bool isConnected(int side, Pipe* tuyau, Pipe* tab[SIZE][SIZE]);
bool isAtValidPlace(Pipe tuyau, Pipe* tab[SIZE][SIZE]);
bool isGameEnd(Pipe* tab[SIZE][SIZE]);
Pipe* InitPipe();
Game InitGame();
bool solveGame(Game* game);
bool solveGameDFS(Pipe * current, Pipe * tab[SIZE][SIZE]);
