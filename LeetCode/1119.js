/**
 * @param {string} s
 * @return {string}
 */
var removeVowels = function (s) {
    s = s.split("").filter((w) => w !== 'e' && w !== 'o' && w !== 'i' && w !== 'u' && w !== 'a');
    return (s.join(""));
};