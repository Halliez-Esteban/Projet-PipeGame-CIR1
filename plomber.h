#pragma once
//***********************************************//
//******************Tuyaux***********************//
//***********************************************//

#include <stdio.h>
#include <stdlib.h>
#include <time.h>
#include <string.h>
#include <locale.h>
#include <stdbool.h>
#include <math.h> 
#define RIGHT 1
#define UP 0
#define LEFT 3
#define DOWN 2
//#define test 2
//#define easy 5
#define intermediate 7
//#define hard 9
#ifdef test
#define SIZE 2
#endif
#ifdef easy
#define SIZE 5
#endif
#ifdef intermediate
#define SIZE 7
#endif
#ifdef hard
#define SIZE 9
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
	int previous[4];
}Pipe;

typedef struct doublereturn2 {
	struct game* game;
	bool valretour;
}DoubleReturn2;

typedef struct doublereturn {
	Pipe* previousPipe;
	Pipe* currentPipe;
}DoubleReturn;

//Création de la structure jeu
typedef struct game {
	int size; //Taille de la grille de niveau
#ifdef easy
	Pipe* tab[5][5];
#endif
#ifdef intermediate
	Pipe* tab[7][7];
#endif
#ifdef hard
	Pipe* tab[9][9];
#endif
#ifdef test
	Pipe* tab[2][2];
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
DoubleReturn*TakeNextPipe(Pipe* currentPipe, Pipe* previousPipe, Game* game);
DoubleReturn2* SolveGame(Game* game);
int IsGameSolved(Game* game);
Game InitValidGame();


//***********************************************//
//******************Piles************************//
//***********************************************//


#include<stdlib.h>
#include<stdio.h>
#include<time.h>
#include<locale.h>
#include<stdbool.h>
#include <math.h> 
#include "plomber.h"
// définition du symbole de dépassement de pile
#define STACKOVERFLOW -1
// définition d'une pile à l'aide d'une structure
typedef struct Stack {
	int stackMaxSize;  // taille max
	int stackNbElemts; // nb d'éléments actuellement dans la pile
	Pipe* tab[400];// le tableau de données qu'il faut allouer
} Stack;
// implémentation des Piles avec des tableaux dynamiques
// création d'un pile
void NewStack(Stack** stack, int initialStackSize);
bool isStackFull(Stack* stack);
bool isStackEmpty(Stack* stack);
int push(Stack* stack, struct pipe* pipe);
int pull(Stack* stack, struct pipe* pipe);
int peek(Stack* stack, struct pipe* pipe);