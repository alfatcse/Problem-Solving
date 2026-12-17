/**
 * @param {string} s
 * @return {boolean}
 */
var areOccurrencesEqual = function (s) {
    const freq = new Map();
    for (const item of s) {
        freq.set(item, (freq.get(item) || 0) + 1);
    }
    if (new Set(freq.values()).size === 1) return true;
    else return false;
};