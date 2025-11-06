import { Component } from '@angular/core';
import { Cell } from '../cell/cell';

@Component({
  selector: 'app-board',
  imports: [Cell],
  templateUrl: './board.html',
  styleUrl: './board.css',
})
export class Board {

  board : any[] = [[1,2,3],[4,5,6],[7,8,9]];
  msg = ""
  player_1 = true;

  turn : number = 1;

  finished : boolean = false;


  getPos(dict : {X: number, Y: number}) {
    let x = dict.X;
    let y = dict.Y;
    console.log("Board received position: "+dict.X+", "+dict.Y);
    console.log("Value at that position is: "+this.board[x][y]);

    this.board[x][y] = this.player_1 ? 'X' : 'O';
    this.player_1 = !this.player_1;
    this.turn ++;
    if (this.turn > 9) {
      this.showMsg("It's a draw!");
      this.finished = true;
    }else if(this.Win()){
      // win message is shown in Win()
    }
  }

  showMsg(message: string) {
    this.msg = message;
  }

  resetBoard(){
    this.board = [[1,2,3],[4,5,6],[7,8,9]];
    this.msg = "";
    this.player_1 = true;
    this.turn = 1;
    this.finished = false;
  }


  Win(){
    let wins = [[[0,0],[0,1],[0,2]],[[1,0],[1,1],[1,2]],[[2,0],[2,1],[2,2]], //rows
                [[0,0],[1,0],[2,0]],[[0,1],[1,1],[2,1]],[[0,2],[1,2],[2,2]], //columns
                [[0,0],[1,1],[2,2]],[[0,2],[1,1],[2,0]]];
    for (let condition of wins){
      let a = this.board[condition[0][0]][condition[0][1]];
      let b = this.board[condition[1][0]][condition[1][1]];
      let c = this.board[condition[2][0]][condition[2][1]];
      if (a == b && b == c){
        this.finished = true;
        this.showMsg("Player "+a+" wins!");
        return true;
      }
    }
    return false;
  }
}
