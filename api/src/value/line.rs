use super::board::BOARD_SIZE;
use super::cell::{Cell, Digit, CellParseError};
use super::unit::{Unit};

#[derive(Debug, PartialEq, Eq)]
pub struct Line {
    cells: [Cell; BOARD_SIZE],
}

impl Unit for Line {
    fn cells(&self) -> &[Cell; BOARD_SIZE] {
        &self.cells
    }

    fn from_cells(cells: [Cell; BOARD_SIZE]) -> Self {
        Self::new(cells)
    }
}

impl Line {
    pub fn new(cells: [Cell; BOARD_SIZE]) -> Self {
        Self { cells }
    }
}

impl TryFrom<[&str; BOARD_SIZE]> for Line {
    type Error = CellParseError;

    fn try_from(values: [&str; BOARD_SIZE]) -> Result<Self, Self::Error> {
        let cells = parse_values(values)?;
        Ok(Self { cells })
    }
}

fn parse_values(values: [&str; BOARD_SIZE]) -> Result<[Cell; BOARD_SIZE], CellParseError> {
    values.map(Cell::try_from)
          .into_iter()
          .collect::<Result<Vec<_>, _>>()
          .and_then(|cells| {
              cells.try_into().map_err(|_| {
                  CellParseError::InvalidValue("row must contain 9 cells".to_string())
              })
          })
}

#[cfg(test)]
include!("./line.test.rs");
