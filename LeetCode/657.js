/**
 * @param {string} moves
 * @return {boolean}
 */
var judgeCircle = function (moves) {
    let x = 0;
    let y = 0;
    for (let m of moves) {
        if (m === 'U') y++;
        if (m === 'D') y--;
        if (m === 'L') x--;
        if (m === 'R') x++;
    }
    if (x === 0 && y === 0) return true;
    else return false;
};