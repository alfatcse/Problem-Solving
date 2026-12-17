/**
 * @param {string} s
 * @return {string}
 */
var freqAlphabets = function (s) {
    let res = "";
    for (let i = 0; i < s.length; i++) {
        if (s[i + 2] === '#') {
            let t = s[i] + s[i + 1];
            res += (String.fromCharCode(t * 1 + 96));
            i = i + 2;
        } else {
            res += (String.fromCharCode(s[i] * 1 + 96));
        }
    }
    return (res);
};