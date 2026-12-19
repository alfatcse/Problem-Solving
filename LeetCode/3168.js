/**
 * @param {string} s
 * @return {number}
 */
var minimumChairs = function (s) {
    let res = 0;
    let res1 = [];
    for (let a of s) {
        if (a === 'E') res++;
        if (a === 'L') res--;
        res1.push(res);
    }
    return  (Math.max(...res1));
};