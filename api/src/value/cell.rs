use std::convert::TryFrom;
use std::fmt;

const BLANK_CHAR: char = '.';
const DIGIT_CHAR_MAP: [(Digit, char); 9] = [
    (Digit::One, '1'),
    (Digit::Two, '2'),
    (Digit::Three, '3'),
    (Digit::Four, '4'),
    (Digit::Five, '5'),
    (Digit::Six, '6'),
    (Digit::Seven, '7'),
    (Digit::Eight, '8'),
    (Digit::Nine, '9'),
];

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Cell {
    Blank,
    Digit(Digit),
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Digit {
    One,
    Two,
    Three,
    Four,
    Five,
    Six,
    Seven,
    Eight,
    Nine,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum CellParseError {
    EmptyInput,
    MultipleCharacters(String),
    InvalidValue(String),
}

impl Cell {
    pub fn as_char(&self) -> char {
        match self {
            Cell::Blank => BLANK_CHAR,
            Cell::Digit(digit) => digit.as_char(),
        }
    }

    pub fn is_blank(&self) -> bool {
        matches!(self, Cell::Blank)
    }
}

impl Digit {
    pub const ALL: [Digit; 9] = [
            Digit::One,
            Digit::Two,
            Digit::Three,
            Digit::Four,
            Digit::Five,
            Digit::Six,
            Digit::Seven,
            Digit::Eight,
            Digit::Nine,
        ];

    fn as_char(self) -> char {
        DIGIT_CHAR_MAP
            .iter()
            .find(|(digit, _)| *digit == self)
            .map(|(_, ch)| *ch)
            .expect("digit mapping must exist")
    }
}

impl TryFrom<&str> for Cell {
    type Error = CellParseError;

    fn try_from(value: &str) -> Result<Self, Self::Error> {
        let mut chars = value.chars();
        let ch = chars.next().ok_or(CellParseError::EmptyInput)?;

        if chars.next().is_some() {
            return Err(CellParseError::MultipleCharacters(value.to_string()));
        }

        Cell::try_from(ch)
    }
}

impl TryFrom<char> for Cell {
    type Error = CellParseError;

    fn try_from(value: char) -> Result<Self, Self::Error> {
        if value == BLANK_CHAR {
            Ok(Cell::Blank)
        } else {
            Ok(Cell::Digit(Digit::try_from(value)?))
        }
    }
}

impl TryFrom<char> for Digit {
    type Error = CellParseError;

    fn try_from(value: char) -> Result<Self, Self::Error> {
        DIGIT_CHAR_MAP
            .iter()
            .find(|(_, ch)| *ch == value)
            .map(|(digit, _)| *digit)
            .ok_or_else(|| CellParseError::InvalidValue(value.to_string()))
    }
}

impl fmt::Display for Cell {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f, "{}", self.as_char())
    }
}

impl fmt::Display for Digit {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f, "{}", self.as_char())
    }
}
