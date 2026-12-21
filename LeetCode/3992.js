/**
 * @param {string} s
 * @param {character} x
 * @param {character} y
 * @return {string}
 */
var rearrangeString = function (s, x, y) {
    s = s.split('');
    console.log(s);
    if (x.charCodeAt(0) < y.charCodeAt(0)) s.sort((a, b) => b.charCodeAt(0) - a.charCodeAt(0));
    else s.sort((a, b) => a.charCodeAt(0) - b.charCodeAt(0));
    return (s.join(''));
};