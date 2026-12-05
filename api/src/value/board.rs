use std::convert::TryFrom;
use std::fmt;
use std::array;

use super::grids::Grids;
use super::cell::{Cell, CellParseError};
use super::line::{Line};
use super::grid::{Grid, GRID_SIZE};
use super::unit::{Unit};

pub const BOARD_SIZE: usize = 9;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct Board {
    rows: [Row; BOARD_SIZE],
}
pub struct BoardPosition {
    pub(super) row_index: usize, 
    pub(super) col_index: usize
}

type Row = [Cell; BOARD_SIZE];
type Col = [Cell; BOARD_SIZE];

impl TryFrom<[[&str; BOARD_SIZE]; BOARD_SIZE]> for Board {
    type Error = CellParseError;

    fn try_from(value: [[&str; BOARD_SIZE]; BOARD_SIZE]) -> Result<Self, Self::Error> {
        let rows = parse_rows(value)?;
        Ok(Self { rows })
    }
}

impl fmt::Display for Board {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        for (row_index, row) in self.rows.iter().enumerate() {
            for (cell_index, cell) in row.iter().enumerate() {
                if cell_index > 0 {
                    write!(f, " ")?;
                }
                write!(f, "{cell}")?;
            }

            if row_index < self.rows.len() - 1 {
                writeln!(f)?;
            }
        }

        Ok(())
    }
}

fn parse_rows(value: [[&str; BOARD_SIZE]; BOARD_SIZE]) -> Result<[Row; BOARD_SIZE], CellParseError> {
    value
        .map(parse_row)
        .into_iter()
        .collect::<Result<Vec<_>, _>>()
        .and_then(|rows| {
            rows.try_into().map_err(|_| {
                CellParseError::InvalidValue("board must contain 9 rows".to_string())
            })
        })
}

fn parse_row(row: [&str; BOARD_SIZE]) -> Result<Row, CellParseError> {
    row.map(Cell::try_from)
        .into_iter()
        .collect::<Result<Vec<_>, _>>()
        .and_then(|cells| {
            cells.try_into().map_err(|_| {
                CellParseError::InvalidValue("row must contain 9 cells".to_string())
            })
        })
}

impl Board {
    pub fn new(rows: [Row; BOARD_SIZE]) -> Self {
        Self { rows }
    }

    pub fn from_row_lines(rows: [Line; BOARD_SIZE]) -> Self {
        Self { rows: rows.map(|row| *row.cells()) }
    }

    pub fn from_col_lines(cols: [Line; BOARD_SIZE]) -> Self {
        let rows: [Row; BOARD_SIZE] = std::array::from_fn(|row_index| {
            std::array::from_fn(|col_index| {
                cols[col_index].cells()[row_index]
            })
        });
        Self { rows }
    }
    
    pub fn from_grids(grids: Grids) -> Self {
        grids.to_board()
    }
    
    pub fn get_col(&self, col_index: usize) -> Col {
        self.rows.map(|row| row[col_index])
    }

    pub fn get_row_lines(&self) -> [Line; BOARD_SIZE] {
        self.rows.map(Line::new)
    }

    pub fn get_col_lines(&self) -> [Line; BOARD_SIZE] {
        array::from_fn(|col_index| Line::new(self.get_col(col_index)))
    }

    pub fn get_grids(&self) -> [Grid; BOARD_SIZE] {
        Grids::from_board(self).grids
    }

    pub fn is_solved(&self) -> bool {
        self.is_solved_units(self.get_grids()) &&
            self.is_solved_units(self.get_col_lines()) &&
            self.is_solved_units(self.get_row_lines())
    }
    
    pub fn get_cell(&self, row_index: usize, col_index: usize) -> &Cell {
        &self.rows[row_index][col_index]
    }

    fn is_solved_units<T: Unit>(&self, units: [T; BOARD_SIZE]) -> bool {
        units.iter().all(|unit| unit.is_solved())
    }

    pub fn to_array(&self) -> [[char; BOARD_SIZE]; BOARD_SIZE] {
        self.rows.map(|row| {
            row.map(|cell| cell.as_char())
        })
    }
}

#[cfg(test)]
include!("./board.test.rs");
