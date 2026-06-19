#include <iostream>
#include <vector>
#include <cstdlib>
#include <ctime>
#include <algorithm>
#include <random>

using namespace std;

const int N = 9;

void printGridWithBoxes(const vector<vector<int>> &grid) {
    string line = "+-------+-------+-------+";
    for (int i = 0; i < N; i++) {
        if (i % 3 == 0)
            cout << line << "\n";
        for (int j = 0; j < N; j++) {
            if (j % 3 == 0)
                cout << "| ";
            cout << (grid[i][j] == 0 ? ". " : to_string(grid[i][j]) + " ");
        }
        cout << "|\n";
    }
    cout << line << "\n";
}

bool isSafe(const vector<vector<int>> &grid, int row, int col, int num) {
    for (int x = 0; x < N; x++) {
        if (grid[row][x] == num || grid[x][col] == num)
            return false;
    }
    int startRow = row - row % 3, startCol = col - col % 3;
    for (int i = 0; i < 3; i++)
        for (int j = 0; j < 3; j++)
            if (grid[i + startRow][j + startCol] == num)
                return false;
    return true;
}

bool isFull(const vector<vector<int>> &grid) {
    for (int i = 0; i < N; i++)
        for (int j = 0; j < N; j++)
            if (grid[i][j] == 0)
                return false;
    return true;
}

bool checkValidSudoku(const vector<vector<int>> &grid) {
    for (int i = 0; i < N; i++) {
        vector<bool> used(10, false);
        for (int j = 0; j < N; j++) {
            int num = grid[i][j];
            if (num < 1 || num > 9 || used[num])
                return false;
            used[num] = true;
        }
    }
    for (int j = 0; j < N; j++) {
        vector<bool> used(10, false);
        for (int i = 0; i < N; i++) {
            int num = grid[i][j];
            if (used[num])
                return false;
            used[num] = true;
        }
    }
    for (int startRow = 0; startRow < N; startRow += 3) {
        for (int startCol = 0; startCol < N; startCol += 3) {
            vector<bool> used(10, false);
            for (int i = 0; i < 3; i++)
                for (int j = 0; j < 3; j++) {
                    int num = grid[startRow + i][startCol + j];
                    if (used[num])
                        return false;
                    used[num] = true;
                }
        }
    }
    return true;
}

void generatePuzzle(vector<vector<int>> &grid, int numBlanks) {
    srand(time(0));
    while (numBlanks > 0) {
        int row = rand() % N;
        int col = rand() % N;
        if (grid[row][col] != 0) {
            grid[row][col] = 0;
            numBlanks--;
        }
    }
}

bool canPlace(const vector<vector<int>> &grid, int row, int col, int num) {
    return isSafe(grid, row, col, num);
}

void shuffleRows(vector<vector<int>> &grid) {
    random_device rd;
    mt19937 g(rd());
    for (int i = 0; i < 9; i += 3) {
        vector<int> rows = {0, 1, 2};
        shuffle(rows.begin(), rows.end(), g);
        vector<vector<int>> temp(3, vector<int>(9));
        for (int j = 0; j < 3; j++) {
            temp[j] = grid[i + rows[j]];
        }
        for (int j = 0; j < 3; j++) {
            grid[i + j] = temp[j];
        }
    }
}

void shuffleCols(vector<vector<int>> &grid) {
    random_device rd;
    mt19937 g(rd());
    for (int i = 0; i < 9; i += 3) {
        vector<int> cols = {0, 1, 2};
        shuffle(cols.begin(), cols.end(), g);
        for (int j = 0; j < 3; j++) {
            for (int row = 0; row < 9; row++) {
                swap(grid[row][i + j], grid[row][i + cols[j]]);
            }
        }
    }
}

bool solveSudoku(vector<vector<int>>& grid) {
    for (int row = 0; row < N; row++) {
        for (int col = 0; col < N; col++) {
            if (grid[row][col] == 0) {
                vector<int> numbers = {1, 2, 3, 4, 5, 6, 7, 8, 9};
                random_device rd;
                mt19937 g(rd());
                shuffle(numbers.begin(), numbers.end(), g);
                
                for (int num : numbers) {
                    if (isSafe(grid, row, col, num)) {
                        grid[row][col] = num;
                        if (solveSudoku(grid))
                            return true;
                        grid[row][col] = 0;
                    }
                }
                return false;
            }
        }
    }
    return true;
}

int main() {
    srand(time(0));
    
    // Create an empty grid
    vector<vector<int>> fullGrid(N, vector<int>(N, 0));
    
    // Generate a random valid Sudoku puzzle
    solveSudoku(fullGrid);
    
    // Shuffle to make it more random
    shuffleRows(fullGrid);
    shuffleCols(fullGrid);

    vector<vector<int>> solvedGrid = fullGrid; // Save solution

    int numBlanks = rand() % 20 + 40; // Random blanks between 40 and 59
    generatePuzzle(fullGrid, numBlanks);

    vector<vector<bool>> fixedCell(N, vector<bool>(N, false));
    for (int i = 0; i < N; i++)
        for (int j = 0; j < N; j++)
            fixedCell[i][j] = (fullGrid[i][j] != 0);

    vector<vector<int>> userGrid = fullGrid;

    while (true) {
        cout << "\nCurrent Puzzle:\n";
        printGridWithBoxes(userGrid);
        if (isFull(userGrid)) {
            if (checkValidSudoku(userGrid)) {
                cout << "\nCongratulations! You solved the puzzle.\n";
                break;
            } else {
                cout << "\nThe puzzle is full but invalid. Please review your moves.\n";
            }
        }
        cout << "Enter row (1-9), column (1-9), and number (1-9). Enter 0 as number to clear a cell. Enter -1 to exit.\n";
        int row, col, num;
        cin >> row;
        if (row == -1)
            break;
        cin >> col >> num;
        if (row < 1 || row > 9 || col < 1 || col > 9 || num < 0 || num > 9) {
            cout << "Invalid input. Try again.\n";
            continue;
        }
        row--; col--;
        if (fixedCell[row][col]) {
            cout << "This cell is fixed and cannot be modified.\n";
            continue;
        }
        if (num == 0) {
            userGrid[row][col] = 0;
        } else {
            if (canPlace(userGrid, row, col, num)) {
                userGrid[row][col] = num;
            } else {
                cout << "Move conflicts with existing numbers. Try a different number.\n";
            }
        }
    }

    cout << "\nSolved Sudoku:\n";
    printGridWithBoxes(solvedGrid);

    return 0;
}