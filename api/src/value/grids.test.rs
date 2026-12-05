fn parse_srt(values: [&str; BOARD_SIZE]) -> Grid {
    let cells = values.map(|value| {
        Cell::try_from(value).expect("cell is invalid")
    });
    Grid::from_cells(cells)
}

#[test]
fn get_by_index_test() {
    let grid1 = parse_srt(["2","1","3", "4","5","6", "7","8","9"]);
    let grid2 = parse_srt(["4","5","6", "7","8","9", "1","2","3"]);
    let grid3 = parse_srt(["7","8","9", "1","2","3", "4","5","6"]);
    let grid4 = parse_srt(["2","3","4", "5","6","7", "8","9","1"]);
    let grid5 = parse_srt(["5","6","7", "8","9","1", "2","3","4"]);
    let grid6 = parse_srt(["8","9","1", "2","3","4", "5","6","7"]);
    let grid7 = parse_srt(["3","4","5", "6","7","8", "9","1","2"]);
    let grid8 = parse_srt(["6","7","8", "9","1","2", "3","4","5"]);
    let grid9 = parse_srt(["9","1","2", "3","4","5", "6","7","8"]);
    let grids = Grids { grids: [grid1, grid2, grid3, grid4, grid5, grid6, grid7, grid8, grid9] };

    assert_eq!(grids.get_grid_by_index(0), &grid1);
}
