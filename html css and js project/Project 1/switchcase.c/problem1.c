#include <stdio.h>
int main(){
    int units;
    int rates;
    scanf("%d",&units);
    scanf("%d",&rates);
    int bill=(units*rates);
    char type;
    scanf("%c",&type);
    switch(type){
        case 1:
        printf("Domestic %d",bill);
        break;
        case 2:
        printf("Commercial %d"bill);
        break;
        default:
        printf("Invalid");
    }
    return 0;

}