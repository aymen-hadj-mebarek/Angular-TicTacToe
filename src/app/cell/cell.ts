import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-cell',
  standalone: true,
  imports: [],
  templateUrl: './cell.html',
  styleUrl: './cell.css',
})
export class Cell {

  //  receiving the value of the cell to display
  valueInput = input()
  X = input.required<number>()
  Y = input.required<number>()
  player = input<string>()
  finishedIn = input<boolean>()

  // this will be responsible for sending the data to the parent
  PosOutput = output<{X: number, Y: number}>()
  msgOutput = output<string>()
  // handling the click on the cell
  cellClicked() {
    console.log("Cell clicked! Value is: " + this.valueInput() + " at position (" + this.X() + "," + this.Y() + ")");
    let msg = "Player "+this.player()+" played at cell ("+this.valueInput()+")"
    this.msgOutput.emit( msg );
    this.PosOutput.emit( { X: this.X(), Y: this.Y() } )
  }


}
