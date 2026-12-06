/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortArray = function (nums) {
    let max = Math.max(...nums);
    let min = Math.min(...nums);
    const count = [];
    for (let i = min; i <= max; i++) {
        count[i] = 0;
    }
    for (let i = 0; i < nums.length; i++) {
        count[nums[i]]++;
    }
    let sortedArr = [];
    for (let i = min; i <= max; i++) {
        while (count[i] > 0) {
            sortedArr.push(i);
            count[i]--;
        }
    }
    return (sortedArr);
};