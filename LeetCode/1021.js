/**
 * @param {string} s
 * @return {string}
 */
var removeOuterParentheses = function (s) {
    let res = "";
    let depth = 0;
    for (let a of s) {
        if (a === "(") {
            if (depth > 0) {
                res += "(";
            }
            depth++;
        } else if (a === ")") {
            depth--;
            if (depth > 0) {
                res += ")";
            }
        }
    }
   return (res);
};