/**
 * @param {number} n
 * @param {string[]} commands
 * @return {number}
 */
var finalPositionOfSnake = function (n, commands) {
    let x = 0;
    let y = 0;
    for (let c of commands) {
        if (c === "UP") {
            y--;
        }
        if (c === "DOWN") {
            y++;
        }
        if (c === "RIGHT") {
            x++;
        }
        if (c === "LEFT") {
            x--;
        }
    }
    return ((y * n) + x);
};