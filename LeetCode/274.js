/**
 * @param {number[]} citations
 * @return {number}
 */
var hIndex = function (citations) {
    citations.sort((a, b) => a - b);
    let res = -1;
    for (let i = 0; i < citations.length; i++) {
        res = Math.max(res, Math.min(citations[i], citations.length - i));
    }
    return (res);
};