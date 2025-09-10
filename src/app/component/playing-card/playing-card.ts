import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { Monster } from '../../models/monster.model';
import { MonsterTypeProperties } from '../../utils/monster.utils';

@Component({
  selector: 'app-playing-card',
  standalone: true,
  imports: [],
  templateUrl: './playing-card.html',
  styleUrl: './playing-card.css'
})
export class PlayingCard implements OnChanges, OnInit {
  @Input() monster: Monster = new Monster();
  monsterTypeIcon: string = "assets/img/electric.png";
  backgroundcolor: string = "rgb(255,255,104)"; 
  
  ngOnInit(): void {
    this.updateTypeProperties();
  }
  
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['monster'] && 
        changes['monster'].previousValue && 
        changes['monster'].currentValue &&
        changes['monster'].previousValue.type !== changes['monster'].currentValue.type) {
      this.updateTypeProperties();
    }
  }
  
  private updateTypeProperties(): void {
    if (this.monster && this.monster.type && MonsterTypeProperties[this.monster.type]) {
      this.monsterTypeIcon = MonsterTypeProperties[this.monster.type].imageUrl;
      this.backgroundcolor = MonsterTypeProperties[this.monster.type].color;
    }
  }
}