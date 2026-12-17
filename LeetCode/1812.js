/**
 * @param {string} coordinates
 * @return {boolean}
 */
var squareIsWhite = function (coordinates) {
    if (coordinates[0].charCodeAt(0) % 2 === 0) {
        if (coordinates[1].charCodeAt(0) % 2 === 0) {
            return false;
        } else {
            return true;
        }
    }
    else {
        if (coordinates[1].charCodeAt(0) % 2 === 0) {
            return true;
        } else {
            return false;
        }
    }
};