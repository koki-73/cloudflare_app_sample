use crate::value::grids::Grids;
use crate::value::{board::Board, board::BOARD_SIZE, unit::Unit};
use crate::value::{line::Line};
use crate::value::grid::{Grid};

pub(in crate::service) fn use_final_cell_strategy(board: &Board) -> Board {
    // lines, rows, gridsをイテレート処理で穴埋めして新しいboardを返す
    let new_row_lines: [Line; BOARD_SIZE] = board.get_row_lines().map(|line| {
        match line.solve_final_piece() {
            Ok(new_line) => new_line,
            Err(_e) => line,
        }
    });
    let mut new_board = Board::from_row_lines(new_row_lines);
    new_board = solve_by_col_lines(&new_board);
    new_board = solve_by_grids(&new_board);
    new_board
}

fn solve_by_row_lines(board: &Board) -> Board {
    solve_by_lines(board.get_row_lines())
}

fn solve_by_col_lines(board: &Board) -> Board {
    solve_by_lines(board.get_col_lines())
}

fn solve_by_lines(lines: [Line; BOARD_SIZE]) -> Board {
    let new_liens = lines.map(|line| {
        match line.solve_final_piece() {
            Ok(new_line) => new_line,
            Err(_e) => line,
        }
    });
    Board::from_col_lines(new_liens)
}

fn solve_by_grids(board: &Board) -> Board {
    let new_grids = Grids::from_board(board).grids.map(|grid| {
        match grid.solve_final_piece() {
            Ok(new_line) => new_line,
            Err(_e) => grid,
        }
    });
    (Grids { grids: new_grids }).to_board()
}
