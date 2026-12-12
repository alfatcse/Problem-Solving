/**
 * @param {string} s
 * @return {string}
 */
var reverseByType = function (s) {
    let l = [];
    let sc = [];
    let res = "";
    for (let i = 0; i < s.length; i++) {
        if (s[i].charCodeAt() < 123 && s[i].charCodeAt() > 96) {
            l.push(s[i]);
        } else sc.push(s[i]);
    }
    if (l.length === 0) return sc.reverse().join("");
    if (sc.length === 0) return l.reverse().join("");
    for (let a of s) {
        if (a.charCodeAt() < 123 && a.charCodeAt() > 96) {
            res+=l.pop();
        }else res+=sc.pop()
    }
    return (res)
};
