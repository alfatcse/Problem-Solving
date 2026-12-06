/**
 * @param {number[]} costs
 * @param {number} coins
 * @return {number}
 */
var maxIceCream = function (costs, coins) {
    let max = Math.max(...costs);
    let min = Math.min(...costs);
    let count = [];
    for (let i = min; i <= max; i++) {
        count[i] = 0;
    }
    for (let i = 0; i < costs.length; i++) {
        count[costs[i]]++;
    }
    let sortedArr = [];
    for (let i = min; i <= max; i++) {
        while (count[i] > 0) {
            sortedArr.push(i);
            count[i]--;
        }
    }
    let res = 0;
    let r = 0;
    for (let i = 0; i < sortedArr.length; i++) {
        if (res <= coins) {
            res += sortedArr[i];
            r = i ;
        }
        if (res > coins) {
            r = i - 1;
            break;
        }
    }
    return (r+1);
};