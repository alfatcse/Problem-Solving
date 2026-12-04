/**
 * @param {string} s
 * @return {string}
 */
var replaceDigits = function (s) {
    let res = [];
    for (let i = 0; i < s.length; i++) {
        if (i % 2 === 1) {
            res.push(String.fromCharCode(s[i - 1].charCodeAt(0) + s[i].charCodeAt(0) - '0'.charCodeAt(0)));
        } else {
            res.push(s[i]);
        }
    }
    return (res.join(''));
};