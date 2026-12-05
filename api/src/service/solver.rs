use crate::value::board::{Board};
use crate::value::unit::Unit;
use super::solve_strategy::solve_by;
use super::solve_strategies::use_final_cell_strategy;

pub fn solve(board: &Board) -> Result<Board, &'static str> {
    let new_board = solve_by(board, use_final_cell_strategy);

    let is_completed = new_board.get_col_lines().iter().all(|line| { line.is_solved()});
    if is_completed {Ok(new_board)} else {Err("完成できませんでした")}
}

#[cfg(test)]
include!("./solver.test.rs");
