/**
 * @param {string} s
 * @return {boolean}
 */
var halvesAreAlike = function (s) {
    return (((s.slice(0, (s.length / 2))).match(/[aeiou]/gi) || []).length) === (((s.slice((s.length / 2), s.length)).match(/[aeiou]/gi) || []).length)
};