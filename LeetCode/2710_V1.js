/**
 * @param {string} num
 * @return {string}
 */
var removeTrailingZeros = function (num) {
    let res = num.split('');
    for (let i = res.length - 1; i >= 0;) {
        console.log(res[i]);
        if (res[i] === '0') {
            res.pop();
            i = res.length - 1;
        }
        if (res[i] !== '0') break;
    }
    return (res.join(""));
};