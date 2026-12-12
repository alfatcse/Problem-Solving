/**
 * @param {number[][]} rooks
 * @return {number}
 */
var minMoves = function (rooks) {
    let a = [];
    let b = [];
    for (let r of rooks) {
        a.push(r[0]);
        b.push(r[1]);
    }
    a.sort((a, b) => a - b);
    b.sort((a, b) => a - b);
    let res = 0;
    for (let i = 0; i < rooks.length; i++) {
        res += Math.abs(i - a[i]) + Math.abs(i - b[i]);
    }
    return (res);
};