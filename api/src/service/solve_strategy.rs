use crate::value::board::{Board};

type SolveStrategy = fn(&Board) -> Board;

pub fn solve_by(board: &Board, strategy: SolveStrategy) -> Board {
    let mut prev_board = *board;

    loop {
        let new_board = strategy(&prev_board);

        let is_stable = new_board == prev_board;
        if is_stable { break new_board }

        prev_board = new_board;
    }
}
