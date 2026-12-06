/**
 * @param {string} s
 * @return {string}
 */
var smallestPalindrome = function (s) {
    let freq = new Map();
    for (const ch of s) {
        freq.set(ch, (freq.get(ch) || 0) + 1);
    }
    let res = Array(s.length).fill('');
    freq = [...freq].sort((a, b) => a[0].localeCompare(b[0]));
    for (let r = 0, i = 0, j = s.length - 1; r < freq.length; r++) {
        while (freq[r][1] >= 2) {
            res[i] = freq[r][0];
            res[j] = freq[r][0];
            i++;
            j--;
            freq[r][1] -= 2;
        }
        if (freq[r][1] === 1) {
            res[Math.floor(s.length / 2)] = freq[r][0];
        }
    }
    return (res.join(""));
};