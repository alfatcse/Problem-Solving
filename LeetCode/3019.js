/**
 * @param {string} s
 * @return {number}
 */
var countKeyChanges = function (s) {
    s = s.toUpperCase();
    let res = 0;
    for (let i = 0; i < s.length - 1; i++) {
        if (s[i] !== s[i + 1]) {
            res++;
        }
    }
   return (res);
};