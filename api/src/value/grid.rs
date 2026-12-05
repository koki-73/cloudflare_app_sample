use super::board::BOARD_SIZE;
use super::cell::{Cell, Digit};
use super::unit::{Unit};

pub const GRID_SIZE: usize = 3;

#[derive(Debug, PartialEq, Eq, Clone, Copy)]
pub struct Grid {
    cells: [Cell; BOARD_SIZE],
}

impl Unit for Grid {
    fn cells(&self) -> &[Cell; BOARD_SIZE] {
        &self.cells
    }

    fn from_cells(cells: [Cell; BOARD_SIZE]) -> Self {
        Self::new(cells)
    }
}

impl Grid {
    pub fn new(cells: [Cell; BOARD_SIZE]) -> Self {
           Self { cells }
       }
}
