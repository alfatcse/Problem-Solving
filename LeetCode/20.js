/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function (s) {
    let res = [];
    for (let a of s) {
        if (a === '(' || a === '{' || a === '[') {
            res.push(a);
        } else {
            if (a === ')' && res[res.length - 1] === '(') {
                res.pop();
            } else if (a === ']' && res[res.length - 1] === '[') {
                res.pop();
            } else if (a === '}' && res[res.length - 1] === '{') {
                res.pop();
            } else res.push(a);
        }
    }
    return res.length === 0;
};