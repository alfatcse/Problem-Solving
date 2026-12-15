/**
 * @param {string} s
 * @return {string}
 */
var maximumOddBinaryNumber = function (s) {
    let res = [];
    let res1 = [];
    for (let a of s) {
        if (a === '1') res.push('1');
        if (a === '0') res1.push('0');
    }
    let b = res.pop();
    res1.push(b);
    return (res.concat(res1).join(''));
};