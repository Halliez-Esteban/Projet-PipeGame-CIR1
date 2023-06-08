#include "plomber.h"

bool SolveGame(Game* game) {
	Stack* pileCorner;
	NewStack(&pileCorner, 400);
	Stack* pileGame;
	NewStack(&pileGame, 400);
	Pipe* currentPipe = (Pipe*)malloc(sizeof(Pipe));
	currentPipe = game->begin;
	push(pileGame, currentPipe);
	int count = 0;
	while ((currentPipe->direction[UP] == 1 && currentPipe->y == 0) || (currentPipe->direction[RIGHT] == 1 && currentPipe->x == sqrt(game->size)-1) || (currentPipe->direction[DOWN] == 1 && currentPipe->y == sqrt(game->size)-1 ) || (currentPipe->direction[LEFT] == 1 && currentPipe->x == 0)) {
		turn(currentPipe);
	}
	push(pileCorner, currentPipe);
	Pipe* previousPipe = (Pipe*)malloc(sizeof(Pipe));
	TakeNextPipe(currentPipe, previousPipe, game);
	if(currentPipe->x==-1) pull(pileCorner, currentPipe);
	while (currentPipe->x != game->end->x && currentPipe->y != game->end->y) {
		push(pileGame, currentPipe);
		while (ConnectedPipe(currentPipe, previousPipe) != true) {
			turn(currentPipe);
		}
		if ((currentPipe->direction[UP] == 1 && currentPipe->y == 0) || (currentPipe->direction[RIGHT] == 1 && currentPipe->x == sqrt(game->size)) - 1 || (currentPipe->direction[DOWN] == 1 && currentPipe->y == sqrt(game->size)) || (currentPipe->direction[LEFT] == 1 && currentPipe->x == 0)) {
			pull(pileCorner, currentPipe);
			turn(currentPipe);
			while (ConnectedPipe(currentPipe, previousPipe) != true) {
				turn(currentPipe);
			}
		}
		else {
			Stack a = *pileGame;
			Pipe* nextPipe = (Pipe*)malloc(sizeof(Pipe));
			if (currentPipe->direction[UP] == 1 && (game->tab[currentPipe->x][currentPipe->y + 1] != previousPipe)) {
				nextPipe = game->tab[currentPipe->x][currentPipe->y + 1];
			}
			if (currentPipe->direction[RIGHT] == 1 && (game->tab[currentPipe->x + 1][currentPipe->y] != previousPipe)) {
				nextPipe = game->tab[currentPipe->x + 1][currentPipe->y];
			}
			if (currentPipe->direction[DOWN] == 1 && (game->tab[currentPipe->x][currentPipe->y - 1] != previousPipe)) {
				nextPipe = game->tab[currentPipe->x][currentPipe->y - 1];
			}
			if (currentPipe->direction[LEFT] == 1 && (game->tab[currentPipe->x - 1][currentPipe->y] != previousPipe)) {
				nextPipe = game->tab[currentPipe->x - 1][currentPipe->y];
			}
			for (int i = 0; i < (a.stackNbElemts); i++) {
				if (nextPipe->x == a.tab[i].x && nextPipe->y == a.tab[i].y) {
					pull(pileCorner, currentPipe);
					turn(currentPipe);
					while (ConnectedPipe(currentPipe, previousPipe) != true) {
						turn(currentPipe);
					}
				}
			}
		}
		TakeNextPipe(currentPipe, previousPipe, game);
		if (currentPipe->x == -1) pull(pileCorner, currentPipe);
		if (isCorner(currentPipe) == true) {
			push(pileCorner, currentPipe);
		}
		if (isStackEmpty(pileCorner) && ((currentPipe->direction[UP] == 1 && currentPipe->y == 0) || (currentPipe->direction[RIGHT] == 1 && currentPipe->x == sqrt(game->size)) - 1 || (currentPipe->direction[DOWN] == 1 && currentPipe->y == sqrt(game->size)) || (currentPipe->direction[LEFT] == 1 && currentPipe->x == 0))) {
			printf("Aucune solution trouvée");
			return false;
			/*for (int i = 0; i < sqrt(game->size); i++) {
				for (int j = 0; j < sqrt(game->size); j++) {
					free(game->tab[i][j]);
				}
			}
			free(game);
			*game=InitGame();
			SolveGame(game);*/
		}
	}
	while (ConnectedPipe(currentPipe, previousPipe) != true) {
		turn(currentPipe);
	}
	printf("Une solution a été trouvée");
	return true;
}
