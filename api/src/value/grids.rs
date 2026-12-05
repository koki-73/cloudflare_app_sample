use std::array;
use super::board::{Board, BoardPosition, BOARD_SIZE};
use super::line::{Line};
use super::grid::{Grid, GRID_SIZE};
use super::cell::Cell;
use super::unit::Unit;

// Gridの順番をルール化しておくため
// 電話ボタンと同じ順にインデックスをとる(左上から右下に向かって昇順)
pub struct Grids {
    pub grids: [Grid; BOARD_SIZE],
}

impl Grids {
    pub fn from_board(board: &Board) -> Self {
        Self {
            grids: array::from_fn(|grid_index| get_grid(board, grid_index))
        } 
    }
    
    pub fn to_board(&self) -> Board {
        // gridsをイテレート -> grid_indexごとに処理
        //   -> 内部でgridをイテレート -> cell_indexごとに処理
        //      -> grid_indexとcell_indexからBoardPositionを取得してrowに入れ込む
        let mut rows = [[Cell::Blank; BOARD_SIZE]; BOARD_SIZE];

        for (grid_index, grid) in self.grids.iter().enumerate() {
            for (cell_index, cell) in grid.cells().iter().enumerate() {
                let position_param = PositionParameter { grid_index, cell_index };
                let BoardPosition { row_index, col_index } = board_position(position_param);
                rows[row_index][col_index] = *cell;
            }
        }
        Board::new(rows)
    }
    
    pub fn get_grid_by_index(&self, index: usize) -> &Grid {
        &self.grids[index]
    }
}

// 電話ボタンと同じ順にインデックスをとる(左上から右下に向かって昇順)
fn get_grid(board: &Board, grid_index: usize) -> Grid {
    // 0~2は1行目(row_inde = 0)、3~5は4行目、6~8は7行目
    let start_row_index = grid_index / GRID_SIZE * GRID_SIZE;
    // 0,3,6は1列目(col_inde = 0)、1,4,7は4列目、2,5,8は7列目
    let start_col_index = grid_index % GRID_SIZE * GRID_SIZE;

    let cells: [Cell; BOARD_SIZE] = std::array::from_fn(|idx| {
        // grid内でのインデックスをもとに対象のcell位置を算出する
        let local_row_idx = idx / GRID_SIZE;
        let local_col_idx = idx % GRID_SIZE;

        *board.get_cell(start_row_index + local_row_idx, start_col_index + local_col_idx)
    });
    Grid::new(cells)
}

// グリッドindexとグリッド内のセルindexから、盤面の行・列を求める
struct PositionParameter {
    grid_index: usize, 
    cell_index: usize
}
fn board_position(param: PositionParameter) -> BoardPosition {
    // 行
    // * グリッドが0-2 -> セルindex0-2: 0, 3-5: 1, 6-8: 2
    // * グリッドが3-5 -> セルindex0-2: 3, 3-5: 4, 6-8: 5
    // * グリッドが6-8 -> セルindex0-2: 6, 3-5: 7, 6-8: 8
    let row_index = (param.grid_index / GRID_SIZE) * GRID_SIZE + param.cell_index / GRID_SIZE;
    
    // 列
    // * グリッドが0, 3, 6 -> セルindex[0,3,6]: 0, [1,4,7]: 1, [2,5,8]: 2
    // * グリッドが1, 4, 7 -> セルindex[0,3,6]: 3, [1,4,7]: 4, [2,5,8]: 5
    // * グリッドが2, 5, 8 -> セルindex[0,3,6]: 6, [1,4,7]: 7, [2,5,8]: 8
    let col_index = (param.grid_index % GRID_SIZE) * GRID_SIZE + param.cell_index % GRID_SIZE;
    BoardPosition { row_index, col_index }
}

#[cfg(test)]
include!("./grids.test.rs");
