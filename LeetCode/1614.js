/**
 * @param {string} s
 * @return {number}
 */
var maxDepth = function (s) {
    let res = [];
    let count = 0;
    for (let a of s) {
        if (a === '(') {
            count++;
            res.push(count);
        } else if (a === ')') {
            count--;
            res.push(count);
        }
    }
    if (!s.includes('(') && !s.includes(')')) return 0;
    return Math.max(...res);
};