/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var filterCharacters = function (s, k) {
    const freq = new Map();
    for (const item of s) {
        freq.set(item, (freq.get(item) || 0) + 1);
    }
    let res = "";
    for(let ch of s){
        if(freq.get(ch)<k)res+=ch;
    }
    return (res);
};