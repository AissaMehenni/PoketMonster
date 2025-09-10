import { Component, input, Input, model, output, Output } from '@angular/core';
import { EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-searchbar',
  imports: [FormsModule],
  templateUrl: './searchbar.html',
  styleUrl: './searchbar.css'
})
export class Searchbar {
  search=model<string>('Initial');
  
  searchButtonClicked=output();

  searchClick(){
    this.searchButtonClicked.emit();
  }
}
