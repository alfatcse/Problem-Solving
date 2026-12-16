/**
 * @param {string} s
 * @return {string}
 */
var clearDigits = function (s) {
    for (let i = 0; i < s.length - 1; i++) {
        if (s[i + 1].charCodeAt(0) >= 48 && s[i + 1].charCodeAt(0) <= 57) {
            s = s.slice(0, i) + s.slice(i + 2, s.length);
            i = -1;
        }
    }
    if (s.length === 0) return "";
    else return s;
};