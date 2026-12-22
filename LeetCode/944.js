/**
 * @param {string[]} strs
 * @return {number}
 */
var minDeletionSize = function (strs) {
    let res = 0;
    for (let col = 0; col < strs[0].length; col++) {   // go column by column
        let ts = [];
        for (let s of strs) {
            ts.push(s.charCodeAt(col));                // this column's letter from each row
        }
        if (JSON.stringify([...ts].sort((a, b) => a - b)) !== JSON.stringify(ts)) {
            res++;                                     // not ascending, so delete it
        }
    }
    return res;
};