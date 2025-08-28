/**
 * Sorts each diagonal in the given matrix in non-decreasing order.
 * @param {number[][]} grid - A 2D array (matrix) of numbers.
 * @returns {number[][]} - The matrix with each diagonal sorted.
 */
function sortMatrix(grid) {
    const n = grid.length;

    // Process each diagonal starting from bottom-left upwards (excluding main diagonal)
    for (let k = n - 2; k >= 0; --k) {
        let i = k, j = 0;
        const tempDiagonal = [];

        // Collect elements of the diagonal
        while (i < n && j < n) {
            tempDiagonal.push(grid[i++][j++]);
        }

        // Sort elements in non-decreasing order
        tempDiagonal.sort((a, b) => a - b);

        // Re-assign sorted elements back along the diagonal
        for (const value of tempDiagonal) {
            grid[--i][--j] = value;
        }
    }

    // Process each diagonal starting from top-right downwards (excluding main diagonal)
    for (let k = n - 2; k > 0; --k) {
        let i = k, j = n - 1;
        const tempDiagonal = [];

        // Collect elements of the diagonal
        while (i >= 0 && j >= 0) {
            tempDiagonal.push(grid[i--][j--]);
        }

        // Sort elements in non-decreasing order
        tempDiagonal.sort((a, b) => a - b);

        // Re-assign sorted elements back along the diagonal
        for (const value of tempDiagonal) {
            grid[++i][++j] = value;
        }
    }

    return grid;
}
