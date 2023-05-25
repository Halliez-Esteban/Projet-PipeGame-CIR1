#include "plomber.h"
#include"piles.h"

void SolveGame(Game* game) {
	Stack** pileCorner;
	NewStack(pileCorner, 400);
	Stack** pileGame;
	NewStack(pileGame, 400);
	Pipe* currentPipe = game->begin;
	push(*pileGame, currentPipe);
	while ((currentPipe->direction[UP] == 1 && currentPipe->y == 0) || (currentPipe->direction[RIGHT] == 1 && currentPipe->x == sqrt(game->size)) - 1 || (currentPipe->direction[DOWN] == 1 && currentPipe->y == sqrt(game->size)) || (currentPipe->direction[LEFT] == 1 && currentPipe->x == 0)) {
		turn(currentPipe);
	}
	push(*pileCorner, currentPipe);
	Pipe* previousPipe;
	TakeNextPipe(currentPipe, previousPipe, game);
	while (currentPipe->x != game->end->x && currentPipe->y != game->end->y) {
		push(*pileGame, currentPipe);
		while (ConnectedPipe(currentPipe, previousPipe) != true) {
			turn(currentPipe);
		}
		if ((currentPipe->direction[UP] == 1 && currentPipe->y == 0) || (currentPipe->direction[RIGHT] == 1 && currentPipe->x == sqrt(game->size)) - 1 || (currentPipe->direction[DOWN] == 1 && currentPipe->y == sqrt(game->size)) || (currentPipe->direction[LEFT] == 1 && currentPipe->x == 0)) {
			pull(*pileCorner, currentPipe);
			turn(currentPipe);
			while (ConnectedPipe(currentPipe, previousPipe) != true) {
				turn(currentPipe);
			}
		}
		else {
			Stack a = **pileGame;
			Pipe* nextPipe;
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
					pull(*pileCorner, currentPipe);
					turn(currentPipe);
					while (ConnectedPipe(currentPipe, previousPipe) != true) {
						turn(currentPipe);
					}
				}
			}
		}
		TakeNextPipe(currentPipe, previousPipe, game);
		if (isCorner(currentPipe) == true) {
			push(*pileCorner, currentPipe);
		}
		if (isStackEmpty(*pileCorner) && ((currentPipe->direction[UP] == 1 && currentPipe->y == 0) || (currentPipe->direction[RIGHT] == 1 && currentPipe->x == sqrt(game->size)) - 1 || (currentPipe->direction[DOWN] == 1 && currentPipe->y == sqrt(game->size)) || (currentPipe->direction[LEFT] == 1 && currentPipe->x == 0))) {
			printf("Aucune solution trouvée");
			*game=InitGame();
			SolveGame(game);
		}
	}
	while (ConnectedPipe(currentPipe, previousPipe) != true) {
		turn(currentPipe);
	}
	printf("Une solution a été trouvée");
	return;
}
