export type CellState = 'EMPTY' | 'FILL' | 'CROSS';

export interface Level {
    id: string; // Changed to string for flexibility
    name: string;
    width: number;
    height: number;
    solution: boolean[][]; // The target picture
}

/**
 * Generates the row and column clues based on the solution grid.
 */
export function generateClues(grid: boolean[][]): { rows: number[][], cols: number[][] } {
    const height = grid.length;
    const width = grid[0].length;

    const rows = grid.map(row => {
        const clues: number[] = [];
        let count = 0;
        for (const cell of row) {
            if (cell) {
                count++;
            } else if (count > 0) {
                clues.push(count);
                count = 0;
            }
        }
        if (count > 0) clues.push(count);
        return clues.length ? clues : [0];
    });

    const cols: number[][] = [];
    for (let x = 0; x < width; x++) {
        const clues: number[] = [];
        let count = 0;
        for (let y = 0; y < height; y++) {
            if (grid[y][x]) {
                count++;
            } else if (count > 0) {
                clues.push(count);
                count = 0;
            }
        }
        if (count > 0) clues.push(count);
        cols.push(clues.length ? clues : [0]);
    }

    return { rows, cols };
}

/**
 * Checks if the current grid state matches the solution.
 * Note: Only 'FILL' cells need to match the 'true' in solution.
 * 'CROSS' and 'EMPTY' are effectively the same for "correctness" regarding the picture,
 * but usually we just check if FILLED cells match exactly.
 */
export function checkCompletion(current: CellState[][], solution: boolean[][]): boolean {
    for (let y = 0; y < solution.length; y++) {
        for (let x = 0; x < solution[0].length; x++) {
            const isFilled = current[y][x] === 'FILL';
            const shouldBeFilled = solution[y][x];
            if (isFilled !== shouldBeFilled) return false;
        }
    }
    return true;
}
