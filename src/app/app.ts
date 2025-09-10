import { Component, computed, effect, inject, model, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PlayingCard } from './component/playing-card/playing-card';
import { Monster } from './models/monster.model';
import { Searchbar } from "./component/searchbar/searchbar";
import { MonsterType } from './utils/monster.utils';
import { CommonModule } from '@angular/common';
import { MonsterService } from './services/monster/monster';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, PlayingCard, Searchbar, CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {

  monsterService=inject(MonsterService);

  protected readonly title = signal('playing-cards');
  monsters=signal<Monster[]>([]);
  search= model('');

  filteredMonsters(): Monster[] {
  const searchLower = this.search().toLowerCase();
  return this.monsters().filter(monster =>
    monster.name.toLowerCase().includes(searchLower)
  );
}

  
  constructor() {
      this.monsters.set(this.monsterService.getAll());
    
  }
  addMonster(){
    const genericMonster= new Monster();
    this.monsterService.add(genericMonster);
    this.monsters.set(this.monsterService.getAll());
  }
}