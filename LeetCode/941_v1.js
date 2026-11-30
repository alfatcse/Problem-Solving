/**
 * @param {number[]} arr
 * @return {boolean}
 */
var validMountainArray = function (arr) {
    if (arr.length < 3) return false;
    let max = Math.max(...arr);
    let left = arr.slice(0, arr.indexOf(max));
    let right = arr.slice(arr.indexOf(max) + 1, arr.length);
    console.log(left, right);
    if ((new Set(left).size !== left.length) || (new Set(right).size !== right.length)) return false;
    if (left.length === 0 || right.length === 0) return false;
    if ((left.length === 1 || right.length === 1) && (max === left[0] || max === right[0])) return false;
    for (let i = left.length - 1; i >= 0; i--) {
        if (left[i] <= left[i - 1]) return false;
    }
    for (let i = 0; i < right.length; i++) {
        if (right[i] <= right[i + 1]) return false;
    }
    return true;
};