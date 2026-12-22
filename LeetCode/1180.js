/**
 * @param {string} s
 * @return {number}
 */
var countLetters = function (s) {
    let total = 0;
    let stack = [];
    for (let i = 0; i < s.length; i++) {
        if (s[i] === stack[stack.length - 1]) {
            stack.push(s[i]);
            total += stack.length;
        }
        if (stack.length === 0) {
            stack.push(s[i]);
            total += stack.length;
        }
        if (s[i] !== stack[stack.length - 1]) {
            stack = [];
            stack.push(s[i]);
            total += stack.length;
        }
    }
    return (total);
};