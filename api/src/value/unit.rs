use super::board::BOARD_SIZE;
use super::cell::{Cell, Digit};

pub trait Unit: Sized {
    fn cells(&self) -> &[Cell; BOARD_SIZE];
    fn from_cells(cells: [Cell; BOARD_SIZE]) -> Self;

    fn add_digit(&self, index: usize, digit: Digit) -> Self {
        let mut cells = *self.cells();
        cells[index] = Cell::Digit(digit);
        Self::from_cells(cells)
    }

    fn is_include(&self, cell: &Cell) -> bool {
        self.cells().contains(cell)
    }

    fn blank_count(&self) -> usize {
        self.cells().iter().filter(|cell| cell.is_blank()).count()
    }

    fn get_digits(&self) -> Vec<Digit> {
        self.cells()
            .iter()
            .filter_map(|cell| match cell {
                Cell::Blank => None,
                Cell::Digit(digit) => Some(*digit),
            })
            .collect()
    }

    fn get_blank_digits(&self) -> Vec<Digit> {
        let digits = self.get_digits();

        Digit::ALL
            .iter()
            .copied()
            .filter(|digit| !digits.contains(digit))
            .collect()
    }

    fn is_solved(&self) -> bool {
        self.get_blank_digits().is_empty()
    }

    // 残り1つだけblankの場合はunit自身で解決可能
    fn can_solve(&self) -> bool {
        self.get_blank_digits().len() == 1
    }

    fn solve_final_piece(&self) -> Result<Self, &'static str> {
        if !self.can_solve() { return Err("空きが残り1つではないので解決できません。") }

        let blank_index = self.cells().iter().position(|cell| cell.is_blank())
            .expect("index must exist");
        let digit = self.get_blank_digits()[0];
        let solved_unit = self.add_digit(blank_index, digit);
        Ok(solved_unit)
    }
}
