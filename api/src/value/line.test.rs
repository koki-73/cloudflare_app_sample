#[test]
fn is_include_test() {
    let line_numbers = ["5", "3", ".", ".", "7", ".", ".", ".", "."];
    let line = Line::try_from(line_numbers).expect("line must be parsed");

    assert_eq!(line.is_include(&Cell::Digit(Digit::One)), false);
    assert_eq!(line.is_include(&Cell::Digit(Digit::Five)), true);
}

#[test]
fn blank_count_test() {
    let line_numbers = ["5", "3", ".", ".", "7", ".", ".", ".", "."];
    let line = Line::try_from(line_numbers).expect("line must be parsed");

    assert_eq!(line.blank_count(), 6);
}

#[test]
fn get_blank_degits_test() {
    let line_numbers = ["5", "3", ".", ".", "7", ".", "9", "1", "2"];
    let line = Line::try_from(line_numbers).expect("line must be parsed");

    let expected_degits = vec![
        Digit::Four,
        Digit::Six,
        Digit::Eight,
     ];
    assert_eq!(line.get_blank_digits(), expected_degits);
}

#[test]
fn is_solved_test() {
    // 未入力あり
    let line_numbers = ["5", "3", "8", "4", "7", ".", "9", "1", "2"];
    let line = Line::try_from(line_numbers).expect("line must be parsed");
    assert_eq!(line.is_solved(), false);

    // 値重複
    let line_numbers = ["5", "3", "8", "4", "7", "9", "9", "1", "2"];
    let line = Line::try_from(line_numbers).expect("line must be parsed");
    assert_eq!(line.is_solved(), false);

    // OK
    let line_numbers = ["5", "3", "8", "4", "7", "6", "9", "1", "2"];
    let line = Line::try_from(line_numbers).expect("line must be parsed");
    assert_eq!(line.is_solved(), true);
}
#[test]

fn solve_final_piece_test() {
    let line_numbers = ["5", "3", "8", "4", "7", ".", "9", "1", "2"];
    let line = Line::try_from(line_numbers).expect("line must be parsed");
    let expected_line_numbers = ["5", "3", "8", "4", "7", "6", "9", "1", "2"];
    let expected_line = Line::try_from(expected_line_numbers).expect("line must be parsed");
    let solved_line = line.solve_final_piece().expect("must be solved");
    assert_eq!(solved_line, expected_line);
}
