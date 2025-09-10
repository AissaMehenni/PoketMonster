import { MonsterType } from "../utils/monster.utils";

export class Monster{

    id:number=-1;
    name:string="Monster";
    image:string="assets/img/pik.png";
    type:MonsterType=MonsterType.ELECTRIC;
    hp:number=60;
    figureCaption:string="N°001 Monster";
    attackName:string="Standard Attack";
    attackStrength:number=10;
    attackDescription:string="This is a customizable description...";

    copy(): Monster {
        const clone = Object.assign(new Monster(), this);
        clone.id = this.id; // force la recopie de l’id
        return clone;
    }

}