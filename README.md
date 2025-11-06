# Tic Tac Toe (Angular 20)

A simple **Tic Tac Toe** game built with **Angular 20 (standalone components)**.  
This project was made as part of my Angular learning journey.

## 🧩 Overview
The game is composed of two main components:
- **Board Component** – handles the grid, turn logic, win/draw detection, and reset.
- **Cell Component** – represents each cell and communicates user clicks to the board.

## 🚀 Features
- Standalone Angular components using `@Component({standalone: true})`.
- One-way data flow with `input()` and `output()` signals.
- Dynamic board rendering with Angular 20's new `@for` and `@if` syntax.
- Win and draw detection logic.
- Simple restart system.

## 🧠 What’s Good
✅ Modern Angular syntax (signals, inputs/outputs, standalone components).  
✅ Clean component separation (`Board` ↔ `Cell`).  
✅ Functional game logic with reset and win checking.  
✅ Clear use of state management (`player_1`, `turn`, `finished`).

## ⚠️ What Could Be Improved
- Use explicit typing instead of `any[]` (e.g. `(string | number)[][]`).  
- Prevent clicking already-played or finished cells.  
- Refactor draw check (trigger only if no win).  
- Move inline styles to `.css`.  
- Disable clicks after the game ends.

## 🖥️ How to Run
```bash
# clone repo
git clone https://github.com/aymen-hadj-mebarek/Angular-TicTacToe
cd Angular-TicTacToe

# install dependencies
npm install

# run the app
ng serve
```
