/**
 * @param {number[]} bills
 * @return {boolean}
 */
var lemonadeChange = function (bills) {
    if (bills[0] !== 5) return false;
    let five = [];
    let ten = [];
    let twenty = [];
    for (let b of bills) {
        if (b === 5) five.push(b);
        if (b === 10) {
            ten.push(b);
            if (five.length > 0) { five.pop(); } else return false;
        };
        if (b === 20) {
            twenty.push(b);
            if (five.length > 0 && ten.length > 0) { five.pop(); ten.pop() } else if (five.length >= 3) {
                five.pop();
                five.pop();
                five.pop();
            } else return false
        }
    }
    return true;
};