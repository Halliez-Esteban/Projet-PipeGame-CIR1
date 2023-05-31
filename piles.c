#include "plomber.h"

#include<stdbool.h>
#define STACKOVERFLOW -1
// création d'une pile 
// stack : nom de la pile
// initialStackSize: taille de la pile en nombre de valeurs empilables
void NewStack(Stack**stack, int initialStackSize) {
	// allocation de la structure pile
	*stack= (Stack*) malloc(sizeof(Stack));
	if(*stack!= NULL) {
		// allocation du tableau de données
		(*stack)->tab = (Pipe*)malloc(sizeof(Pipe*)*initialStackSize);
		if(((*stack)->tab) != NULL) {
			// initialisation des paramètres de la pile
			(*stack)->stackMaxSize = initialStackSize;
			(*stack)->stackNbElemts = 0;}
		else{
			// la pile n'a pas pu être créée, stack vaut NULL
			free(*stack);
			*stack= NULL;
		}
	}
}
// teste si la piles est pleine
bool isStackFull(Stack* stack) {
	return((stack->stackNbElemts >= stack->stackMaxSize));
};
// teste si la pile est vide
bool isStackEmpty(Stack*stack) {
	return(stack->stackNbElemts == 0);}
// pousse une valeur sur la pile
int push(Stack* stack, Pipe *pipe) {
	if(!isStackFull(stack)) {
		stack->tab[stack->stackNbElemts] = *pipe;
		stack->stackNbElemts++;
		return(0);
	}
	else{
		return(STACKOVERFLOW);
	}
}
// récupère la valeur au sommet de la pile
int pull(Stack*stack, Pipe* pipe) { //Corriger fonction pull
	*pipe = stack->tab[stack->stackNbElemts];
	Pipe* tmp = InitPipe();
	tmp->direction[0] = -1;
	tmp->direction[1] = -1;
	tmp->direction[2] = -1;
	tmp->direction[3] = -1;
	tmp->nbr_sorties = -1;
	tmp->previous[0] = -1;
	tmp->previous[1] = -1;
	tmp->previous[2] = -1;
	tmp->previous[3] = -1;
	tmp->x = -1;
	tmp->y = -1;
	stack->tab[stack->stackNbElemts]=*tmp;
	stack->stackNbElemts--;
	if (&stack->tab[stack->stackNbElemts+1] == tmp) {
		return(EXIT_SUCCESS);
	}
	return(EXIT_FAILURE);
}

int peek(Stack* stack, Pipe* pipe) {
	if (!isStackEmpty(stack)) {
		*pipe = stack->tab[stack->stackNbElemts];
		if (pipe == &stack->tab[stack->stackNbElemts]) {
			printf("La valeur sortante de la pile est le tuyau en [%d;%d] .", pipe->x,pipe->y);
			return(EXIT_SUCCESS);
		}
	}
	return(EXIT_FAILURE);
}