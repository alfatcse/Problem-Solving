/**
 * @param {string} s
 * @return {string[]}
 */
var cellsInRange = function (s) {
    let maxNum = Math.max(s[1].charCodeAt(0), s[4].charCodeAt(0)) - 48;
    let minNum = Math.min(s[1].charCodeAt(0), s[4].charCodeAt(0)) - 48;
    let res = [];
    for (let i = s[0].charCodeAt(0); i <= s[3].charCodeAt(0); i++) {
        for (let j = minNum; j <= maxNum; j++) {
            res.push((String.fromCharCode(i)+ j).toString());
        }
    }
    return (res);
};