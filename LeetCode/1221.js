/**
 * @param {string} s
 * @return {number}
 */
var balancedStringSplit = function (s) {
    let count = 0;
    let res = 0;
    for (let a of s) {
        if (a === 'R') {
            count--;
        } else if (a === 'L') {
            count++;
        }
        if (count === 0) res++;
    }
    return (res);
};