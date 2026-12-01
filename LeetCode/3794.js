/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var reversePrefix = function (s, k) {
    s = s.split('');
    for (let i = 0, j = k - 1; i < j; i++, j--) {
        [s[i], s[j]] = [s[j], s[i]];
    }
    return(s.join(''));
};