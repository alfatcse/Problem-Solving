/**
 * @param {string} keyboard
 * @param {string} word
 * @return {number}
 */
var calculateTime = function (keyboard, word) {
    keyboard = keyboard.split("");
    let sum = 0;
    let currentIndex = 0;
    for (let w of word) {
        sum += Math.abs(currentIndex - keyboard.indexOf(w));
        currentIndex = keyboard.indexOf(w)
    }
    return (sum);
};