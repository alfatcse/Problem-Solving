/**
 * @param {string} s
 * @return {number}
 */
var reverseDegree = function (s) {
    s.split('');
    let sum = 0;
    const arr = Array.from({ length: 26 }, (_, i) => 26 - i);
    for (let i = 0; i < s.length; i++) {
        sum += arr[s[i].charCodeAt(0) - 97] * (i + 1);
    }
    return(sum);
};