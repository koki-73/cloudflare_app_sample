use crate::value::{board::Board, board::BOARD_SIZE, unit::Unit};
use crate::value::{line::Line};

pub(in crate::service) fn final_candidate_strategy(board: &Board) -> Board {
    // 同一の行、列、グリッドに含まれている数字から入力可能な数字を絞り込んで解決
    // let new_row_lines: [Line; BOARD_SIZE] = board.get_row_lines().map(|line| {
    //     match line.solve_final_piece() {
    //         Ok(new_line) => new_line,
    //         Err(_e) => line,
    //     }
    // });
    // Board::from_row_lines(new_row_lines)
}
