/**
 * @param {string} word
 * @return {number}
 */
var minTimeToType = function (word) {
    let res = word.length;
    for (let i = 0; i < word.length - 1; i++) {
        res += (
            Math.min((Math.min(Math.abs('a'.charCodeAt(0) - word[i].charCodeAt(0)),
                Math.abs('a'.charCodeAt(0) - word[i + 1].charCodeAt(0))
            ) + Math.min(
                Math.abs('z'.charCodeAt(0) - word[i].charCodeAt(0)),
                Math.abs('z'.charCodeAt(0) - word[i + 1].charCodeAt(0))
            ) + 1), Math.abs(word[i].charCodeAt(0) - word[i + 1].charCodeAt(0)))
        )
    }
    res += (Math.min(Math.abs('a'.charCodeAt(0) - word[0].charCodeAt(0)), Math.abs(
        'z'.charCodeAt(0) - word[0].charCodeAt(0) + 1
    )));
    return (res);
};