#include "plomber.h"

#define test

Pipe* InitCoude() {
	Pipe* NewPipe;
	NewPipe = (Pipe*)malloc(sizeof(Pipe)); //Allocation de mémoire
	if (NewPipe == NULL)
	{
		fprintf(stderr, "Allocation impossible");
		exit(EXIT_FAILURE);
	}
	NewPipe->direction[0] = 0; //Initialisation des sorties du tuyau
	NewPipe->direction[1] = 1; //Si 1 alors sortie, si 0 pas de sortie
	NewPipe->direction[2] = 1;
	NewPipe->direction[3] = 0;
	return NewPipe;
}
Pipe* InitT() {
	Pipe* NewPipe;
	NewPipe = (Pipe*)malloc(sizeof(Pipe)); //Allocation de mémoire
	if (NewPipe == NULL)
	{
		fprintf(stderr, "Allocation impossible");
		exit(EXIT_FAILURE);
	}
	NewPipe->direction[0] = 0; //Initialisation des sorties du tuyau
	NewPipe->direction[1] = 1; //Si 1 alors sortie, si 0 pas de sortie
	NewPipe->direction[2] = 1;
	NewPipe->direction[3] = 1;
	return NewPipe;
}
Pipe* InitBord() {
	Pipe* NewPipe;
	NewPipe = (Pipe*)malloc(sizeof(Pipe)); //Allocation de mémoire
	if (NewPipe == NULL)
	{
		fprintf(stderr, "Allocation impossible");
		exit(EXIT_FAILURE);
	}
	NewPipe->direction[0] = 1; //Initialisation des sorties du tuyau
	NewPipe->direction[1] = 0; //Si 1 alors sortie, si 0 pas de sortie
	NewPipe->direction[2] = 0;
	NewPipe->direction[3] = 0;
	return NewPipe;
}

void main() {
	srand(time(NULL));
	Game NewGame = InitGame();
	NewGame.tab[0][0] = InitBord();
	NewGame.tab[0][1] = InitT();
	NewGame.tab[1][0] = InitCoude();
	NewGame.tab[1][1] = InitBord();
}

