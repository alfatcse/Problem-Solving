/**
 * @param {string} key
 * @param {string} message
 * @return {string}
 */
var decodeMessage = function (key, message) {
    const set = new Set(key);
    set.delete(' ');
    const unique = [...set];
    let res = "";
    for (let m of message) {
        if (m !== ' ') {
            res += (String.fromCharCode(unique.indexOf(m) + 97));
        }
        else {
            res += (' ');
        }
    }
    return (res);
};