/**
 * @param {string} s
 * @return {number}
 */
var countAsterisks = function (s) {
    let u = s.split("|");
    let res = 0;
    for (let i = 0; i < u.length; i++) {
        if (i % 2 === 0 && u[i].includes("*")) {
            res+=(u[i].split("*").length - 1);
        }
    }
    return (res);
};