#include "plomber.h"

void turn(Pipe* t)
{
	int temp = t->direction[3];  // Sauvegarde de la dernière valeur

	for (int i = 3; i > 0; i--)
	{
		t->direction[i] = t->direction[i - 1];
	}

	t->direction[0] = temp;
}

Pipe* InitPipe() {
	Pipe* NewPipe;//Allocation de mémoire
	NewPipe =(Pipe*)malloc(sizeof(Pipe));
	while(NewPipe==NULL){
		printf("Allocation échouée");
		NewPipe = (Pipe*)malloc(sizeof(Pipe));
	}
	
	int count = 0;

#ifdef hard
		int x = rand() % 3;
		if (x == 0) {
			while (count != 1) { //Tant que le tuyau n'est pas valide, on en regénère un nouveau
				count = 0;
				NewPipe->direction[0] = rand() % 2; //Initialisation des sorties du tuyau
				NewPipe->direction[1] = rand() % 2; //Si 1 alors sortie, si 0 pas de sortie
				NewPipe->direction[2] = rand() % 2;
				NewPipe->direction[3] = rand() % 2;
				if (NewPipe->direction[0] == 1) count++;
				if (NewPipe->direction[1] == 1) count++;
				if (NewPipe->direction[2] == 1) count++;
				if (NewPipe->direction[3] == 1) count++;
				NewPipe->nbr_sorties = count;
			}
		}
		else if (x == 1 || x == 2) {
			while (count != 2) { //Tant que le tuyau n'est pas valide, on en regénère un nouveau
				count = 0;
				NewPipe->direction[0] = rand() % 2; //Initialisation des sorties du tuyau
				NewPipe->direction[1] = rand() % 2; //Si 1 alors sortie, si 0 pas de sortie
				NewPipe->direction[2] = rand() % 2;
				NewPipe->direction[3] = rand() % 2;
				if (NewPipe->direction[0] == 1) count++;
				if (NewPipe->direction[1] == 1) count++;
				if (NewPipe->direction[2] == 1) count++;
				if (NewPipe->direction[3] == 1) count++;
				NewPipe->nbr_sorties = count;
			}
		}
		NewPipe->previous[UP] = 0;
		NewPipe->previous[RIGHT] = 0;
		NewPipe->previous[DOWN] = 0;
		NewPipe->previous[LEFT] = 0;
#endif
#ifdef test
		while (count != 2) { //Tant que le tuyau n'est pas valide, on en regénère un nouveau
			count = 0;
			NewPipe->direction[0] = rand() % 2; //Initialisation des sorties du tuyau
			NewPipe->direction[1] = rand() % 2; //Si 1 alors sortie, si 0 pas de sortie
			NewPipe->direction[2] = rand() % 2;
			NewPipe->direction[3] = rand() % 2;
			if (NewPipe->direction[0] == 1) count++;
			if (NewPipe->direction[1] == 1) count++;
			if (NewPipe->direction[2] == 1) count++;
			if (NewPipe->direction[3] == 1) count++;
			NewPipe->nbr_sorties = count;
		}
		NewPipe->previous[UP] = 0;
		NewPipe->previous[RIGHT] = 0;
		NewPipe->previous[DOWN] = 0;
		NewPipe->previous[LEFT] = 0;
#endif
#ifdef easy
		while (count != 2 /* && count != 4*/) { //Tant que le tuyau n'est pas valide, on en regénère un nouveau
			count = 0;
			NewPipe->direction[0] = rand() % 2; //Initialisation des sorties du tuyau
			NewPipe->direction[1] = rand() % 2; //Si 1 alors sortie, si 0 pas de sortie
			NewPipe->direction[2] = rand() % 2;
			NewPipe->direction[3] = rand() % 2;
			if (NewPipe->direction[0] == 1) count++;
			if (NewPipe->direction[1] == 1) count++;
			if (NewPipe->direction[2] == 1) count++;
			if (NewPipe->direction[3] == 1) count++;
			NewPipe->nbr_sorties = count;
		}
		NewPipe->previous[UP] = 0;
		NewPipe->previous[RIGHT] = 0;
		NewPipe->previous[DOWN] = 0;
		NewPipe->previous[LEFT] = 0;
#endif
#ifdef intermediate
		while (count != 2/* && count != 4*/) { //Tant que le tuyau n'est pas valide, on en regénère un nouveau
			count = 0;
			NewPipe->direction[0] = rand() % 2; //Initialisation des sorties du tuyau
			NewPipe->direction[1] = rand() % 2; //Si 1 alors sortie, si 0 pas de sortie
			NewPipe->direction[2] = rand() % 2;
			NewPipe->direction[3] = rand() % 2;
			if (NewPipe->direction[0] == 1) count++;
			if (NewPipe->direction[1] == 1) count++;
			if (NewPipe->direction[2] == 1) count++;
			if (NewPipe->direction[3] == 1) count++;
			NewPipe->nbr_sorties = count;
		}
		NewPipe->previous[UP] = 0;
		NewPipe->previous[RIGHT] = 0;
		NewPipe->previous[DOWN] = 0;
		NewPipe->previous[LEFT] = 0;
#endif

	return NewPipe;
}

Pipe* InitBeginEnd() {
	int count=0;
	Pipe* NewPipe;//Allocation de mémoire
	NewPipe = malloc(sizeof(Pipe));
	while(NewPipe==NULL) {
		printf("Allocation échouée");
		NewPipe = (Pipe*)malloc(sizeof(Pipe));
	}
	
	while (count != 1) { //Tant que le tuyau n'est pas valide, on en regénère un nouveau
		count = 0;
		NewPipe->direction[0] = rand() % 2; //Initialisation des sorties du tuyau
		NewPipe->direction[1] = rand() % 2; //Si 1 alors sortie, si 0 pas de sortie
		NewPipe->direction[2] = rand() % 2;
		NewPipe->direction[3] = rand() % 2;
		if (NewPipe->direction[0] == 1) count++;
		if (NewPipe->direction[1] == 1) count++;
		if (NewPipe->direction[2] == 1) count++;
		if (NewPipe->direction[3] == 1) count++;
		NewPipe->nbr_sorties = count;
	}
	NewPipe->previous[0] = 0;
	NewPipe->previous[1] = 0;
	NewPipe->previous[2] = 0;
	NewPipe->previous[3] = 0;
	return NewPipe;
}

Game InitGame() {
	Game* newgame;
	newgame = malloc(sizeof(Game));
	while(newgame==NULL) {
		printf("Allocation échouée");
		newgame = (Game*)malloc(sizeof(Game));
	}
	newgame->points = 0;

#ifdef test
	//Création du niveau
	for (int i = 0; i < 2; i++) { //Grille de 2x2
		for (int j = 0; j < 2; j++) {
			newgame->tab[i][j] = InitPipe();
			newgame->tab[i][j]->x = i;
			newgame->tab[i][j]->y = j;
			newgame->points += newgame->tab[i][j]->nbr_sorties;
		}
	}
	newgame->size = 4;
	
	//Création du début du niveau
	int begin_x = 0;
	int begin_y = 0;
	int end_x = 0;
	int end_y = 0;
	while ((end_y == begin_y) && (end_x == begin_x)) {
		begin_x = rand() % 2; //On crée la position en x de l'entrée
		begin_y = rand() % 2;

		//Création Fin du niveau
		end_x = rand() % 2; //On crée la position en x de la sortie
		end_y = rand() % 2;
	}
	

		newgame->begin = InitBeginEnd();
		newgame->end = InitBeginEnd();
		newgame->begin->x = begin_x;
		newgame->begin->y = begin_y;
		newgame->end->x = end_x;
		newgame->end->y = end_y;

		for (int i = 0; i < 2; i++) {
			for (int j = 0; j < 2; j++) {
				if ((newgame->tab[i][j]->x == begin_x) && (newgame->tab[i][j]->y == begin_y)) { //On repère le tuyau de départ dans son code propre 
					newgame->tab[i][j] = newgame->begin;
				}
				if ((newgame->tab[i][j]->x == end_x) && (newgame->tab[i][j]->y == end_y)) { //On repère le tuyau de fin dans son code propre 
					newgame->tab[i][j] = newgame->end;
				}
			}
		}
	return *newgame;
}
#endif

#ifdef easy
//Création du niveau
	for (int i = 0; i < 5; i++) { //Grille de 5x5
		for (int j = 0; j < 5; j++) {
			newgame->tab[i][j] = InitPipe();
			newgame->tab[i][j]->x = i;
			newgame->tab[i][j]->y = j;
			newgame->points += newgame->tab[i][j]->nbr_sorties;
		}
	}
	newgame->size = 25;
	
	//Création du début du niveau
	int begin_x=0;
	int begin_y=0;
	int end_x=0;
	int end_y=0;
	while ((end_y == begin_y) && (end_x == begin_x)) {
		begin_x = rand() % 5; //On crée la position en x de l'entrée
		if (begin_x != 0 && begin_x != 4) { //Si cette entrée n'est pas au bord de la grille selon x, sa position y doit l'être
			int temp = rand() % 2;
			if (temp == 0)
			{
				begin_y = 0;
			}
			else {
				begin_y = 4;
			}
		}
		else {
			begin_y = rand() % 5;
		}

		//Création Fin du niveau
		int decal = rand() % 2;
		if (decal == 0) {
			while (end_x == begin_x - 1 || end_x == begin_x + 1) {
				end_x = rand() % 5; //On crée la position en x de la sortie
				if (end_x != 0 && end_x != 4) { //Si cette sortie n'est pas au bord de la grille selon x, sa position y doit l'être
					int temp = rand() % 2;
					if (temp == 0) {
						end_y = 0;
					}
					else {
						end_y = 4;
					}
				}
				else {
					end_y = rand() % 5;
				}
			}
		}
		if (decal == 1) {
			while (end_y == begin_y - 1 || end_y == begin_y + 1) {
				end_x = rand() % 5; //On crée la position en x de la sortie
				if (end_x != 0 && end_x != 4) { //Si cette sortie n'est pas au bord de la grille selon x, sa position y doit l'être
					int temp = rand() % 2;
					if (temp == 0) {
						end_y = 0;
					}
					else {
						end_y = 4;
					}
				}
				else {
					end_y = rand() % 5;
				}
			}
		}
	}
	
	newgame->begin = InitBeginEnd();
	newgame->end = InitBeginEnd();
	newgame->begin->x = begin_x;
	newgame->begin->y = begin_y;
	newgame->end->x = end_x;
	newgame->end->y = end_y;
	
	for (int i = 0; i < 5; i++) {
		for (int j = 0; j < 5; j++) {
			if ((newgame->tab[i][j]->x == begin_x) && (newgame->tab[i][j]->y == begin_y)) { //On repère le tuyau de départ dans son code propre 
				newgame->tab[i][j] = newgame->begin;
			}
			if ((newgame->tab[i][j]->x == end_x) && (newgame->tab[i][j]->y == end_y)) { //On repère le tuyau de fin dans son code propre 
				newgame->tab[i][j] = newgame->end;
			}
		}
	}
	
	return *newgame;
}
#endif
#ifdef intermediate
//Création du niveau
	for (int i = 0; i < 7; i++) { //Grille de 7x7
		for (int j = 0; j < 7; j++) {
			newgame->tab[i][j] = InitPipe();
			newgame->tab[i][j]->x = i;
			newgame->tab[i][j]->y = j;
			newgame->points += newgame->tab[i][j]->nbr_sorties;
		}
	}
	newgame->size = 49;
	
	//Création du début du niveau
	int begin_x=0;
	int begin_y=0;
	int end_x=0;
	int end_y=0;
	while ((end_y == begin_y) && (end_x == begin_x)) {
		begin_x = rand() % 7; //On crée la position en x de l'entrée
		if (begin_x != 0 && begin_x != 6) { //Si cette entrée n'est pas au bord de la grille selon x, sa position y doit l'être
			int temp = rand() % 2;
			if (temp == 0) {
				begin_y = 0;
			}
			else {
				begin_y = 6;
			}
		}
		else {
			begin_y = rand() % 7;
		}

		//Création Fin du niveau
		int decal = rand() % 2;
		if (decal == 0) {
			while (end_x == begin_x - 1 || end_x == begin_x + 1) {
				end_x = rand() % 7; //On crée la position en x de la sortie
				if (end_x != 0 && end_x != 6) { //Si cette sortie n'est pas au bord de la grille selon x, sa position y doit l'être
					int temp = rand() % 2;
					if (temp == 0) {
						end_y = 0;
					}
					else {
						end_y = 6;
					}
				}
				else {
					end_y = rand() % 7;
				}
			}
		}
		if (decal == 1) {
			while (end_y == begin_y - 1 || end_y == begin_y + 1) {
				end_x = rand() % 5; //On crée la position en x de la sortie
				if (end_x != 0 && end_x != 4) { //Si cette sortie n'est pas au bord de la grille selon x, sa position y doit l'être
					int temp = rand() % 2;
					if (temp == 0) {
						end_y = 0;
					}
					else {
						end_y = 6;
					}
				}
				else {
					end_y = rand() % 7;
				}
			}
		}
	}
	
	newgame->begin = InitBeginEnd();
	newgame->end = InitBeginEnd();
	newgame->begin->x = begin_x;
	newgame->begin->y = begin_y;
	newgame->end->x = end_x;
	newgame->end->y = end_y;
	
	for (int i = 0; i < 7; i++) {
		for (int j = 0; j < 7; j++) {
			if ((newgame->tab[i][j]->x == begin_x) && (newgame->tab[i][j]->y == begin_y)) { //On repère le tuyau de départ dans son code propre 
				newgame->tab[i][j] = newgame->begin;
			}
			if ((newgame->tab[i][j]->x == end_x) && (newgame->tab[i][j]->y == end_y)) { //On repère le tuyau de fin dans son code propre 
				newgame->tab[i][j] = newgame->end;
			}
		}
	}
	
	return *newgame;
}
#endif

#ifdef hard

	//Création du niveau
	for (int i = 0; i < 9; i++) { //Grille de 20x20
		for (int j = 0; j < 9; j++) {
			newgame->tab[i][j] = InitPipe();
			newgame->tab[i][j]->x = i;
			newgame->tab[i][j]->y = j;
			newgame->points += newgame->tab[i][j]->nbr_sorties;
		}
	}
	newgame->size = 81;
	
	//Création du début du niveau
	int begin_x=0;
	int begin_y=0;
	int end_x=0;
	int end_y=0;
	while ((end_y == begin_y) && (end_x == begin_x)) {
		begin_x = rand() % 9; //On crée la position en x de l'entrée
		if (begin_x != 0 && begin_x != 8) { //Si cette entrée n'est pas au bord de la grille selon x, sa position y doit l'être
			int temp = rand() % 2;
			if (temp == 0) {
				begin_y = 0;
			}
			else {
				begin_y = 8;
			}
		}
		else {
			begin_y = rand() % 9;
		}

		//Création Fin du niveau
		int decal = rand() % 2;
		if (decal == 0) {
			while (end_x == begin_x - 1 || end_x == begin_x + 1) {
				end_x = rand() % 9; //On crée la position en x de la sortie
				if (end_x != 0 && end_x != 8) { //Si cette sortie n'est pas au bord de la grille selon x, sa position y doit l'être
					int temp = rand() % 2;
					if (temp == 0) {
						end_y = 0;
					}
					else {
						end_y = 8;
					}
				}
				else {
					end_y = rand() % 9;
				}
			}
		}
		if (decal == 1) {
			while (end_y == begin_y - 1 || end_y == begin_y + 1) {
				end_x = rand() % 9; //On crée la position en x de la sortie
				if (end_x != 0 && end_x != 8) { //Si cette sortie n'est pas au bord de la grille selon x, sa position y doit l'être
					int temp = rand() % 2;
					if (temp == 0) {
						end_y = 0;
					}
					else {
						end_y = 8;
					}
				}
				else {
					end_y = rand() % 9;
				}
			}
		}
	}

	
	newgame->begin = InitBeginEnd();
	newgame->end = InitBeginEnd();
	newgame->begin->x = begin_x;
	newgame->begin->y = begin_y;
	newgame->end->x = end_x;
	newgame->end->y = end_y;
	
	for (int i = 0; i < 9; i++) {
		for (int j = 0; j < 9; j++) {
			if ((newgame->tab[i][j]->x == begin_x) && (newgame->tab[i][j]->y == begin_y)) { //On repère le tuyau de départ dans son code propre 
				newgame->tab[i][j] = newgame->begin;
			}
			if ((newgame->tab[i][j]->x == end_x) && (newgame->tab[i][j]->y == end_y)) { //On repère le tuyau de fin dans son code propre 
				newgame->tab[i][j] = newgame->end;
			}
		}
	}

	return *newgame;
}
#endif

//int IsGameSolved(Game* game) {
//	Pipe* previousPipe;
//	previousPipe->previous[UP] = -1;
//	previousPipe->previous[RIGHT] = -1;
//	previousPipe->previous[DOWN] = -1;
//	previousPipe->previous[LEFT] = -1;
//	Pipe* currentPipe = game->begin;
//	Pipe* nextPipe;
//	while (currentPipe != game->end) {
//		int x = currentPipe->x;
//		int y = currentPipe->y;
//		if (currentPipe->direction[UP] == 1 && previousPipe->previous[UP] != 1 && y != 0) {
//			nextPipe = game->tab[x][y - 1];
//			nextPipe->previous[2] = 1;
//
//		}
//		else if (currentPipe->direction[RIGHT] == 1 && previousPipe->previous[RIGHT] != 1 && (x != sqrt(game->size) - 1)) {
//			nextPipe = game->tab[x + 1][y];
//			nextPipe->previous[3] = 1;
//		}
//		else if (currentPipe->direction[DOWN] == 1 && previousPipe->previous[DOWN] != 1 && (y != sqrt(game->size) - 1)) {
//			nextPipe = game->tab[x][y + 1];
//			nextPipe->previous[0] = 1;
//		}
//		else if (currentPipe->direction[LEFT] == 1 && previousPipe->previous[LEFT] != 1 && x != 0) {
//			nextPipe = game->tab[x - 1][y];
//			nextPipe->previous[1] = 1;
//		}
//		else currentPipe->x = -1;
//		if (currentPipe->x == -1) {
//			printf("Le jeu n'est pas résolu !");
//			return EXIT_FAILURE;
//		}
//		if ((currentPipe->direction[UP] != 1 || nextPipe->direction[DOWN] != 1) && (currentPipe->direction[RIGHT] != 1 || nextPipe->direction[LEFT] != 1) && (currentPipe->direction[DOWN] != 1 || nextPipe->direction[UP] != 1) && (currentPipe->direction[LEFT] != 1 || nextPipe->direction[UP] != 1)) {
//			printf("Le jeu n'est pas résolu !");
//			return EXIT_FAILURE;
//		}
//		Pipe* tmp = currentPipe;
//		currentPipe = nextPipe;
//		previousPipe = tmp;
//	}
//	printf("Bien Joué ! Vous avez résolu le jeu !");
//	return EXIT_SUCCESS;
//}

Game InitValidGame() {
	Game game = InitGame();
	while (SolveGame(&game)->valretour != true) {
		/*for (int i = 0; i < sqrt(game.size); i++) {
			for (int j = 0; j < sqrt(game.size); j++) {
				free(game.tab[i][j]);
			}
		}
		free(&game);*/
		game = InitGame();
	}
	game = *SolveGame(&game)->game;
	return game;
}
