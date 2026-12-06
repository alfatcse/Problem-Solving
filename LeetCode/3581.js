/**
 * @param {number} n
 * @return {number}
 */
var countOddLetters = function (n) {
    let numbers = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
    let res = "";
    n = n.toString();
    for (let i = 0; i < n.length; i++) {
        res += (numbers[Math.floor(n[i])])
    }
    const freq = new Map();
    for (const ch of res) {
        freq.set(ch, (freq.get(ch) || 0) + 1);
    }
    let total = 0;
    [...freq].map((a) => {
        if (a[1] % 2 === 1) total++;
    })
    return (total);
};