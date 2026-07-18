use std::convert::TryFrom;
use std::fmt;

use super::cell::{Cell, CellParseError};

const BOARD_SIZE: usize = 9;

pub struct Board {
    rows: [Row; BOARD_SIZE],
}

type Row = [Cell; BOARD_SIZE];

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

#[cfg(test)]
include!("./test.rs");
