/**
 * @param {number} columnNumber
 * @return {string}
 */
var convertToTitle = function (columnNumber) {
    let s = "";
    while (columnNumber > 0) {
        columnNumber--;
        s += (String.fromCharCode(65 + (columnNumber % 26)));
        columnNumber = Math.floor(columnNumber / 26);
    }
    return ([...s].reverse().join(''));
};