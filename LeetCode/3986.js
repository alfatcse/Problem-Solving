/**
 * @param {string} startTime
 * @param {string} endTime
 * @return {number}
 */
var secondsBetweenTimes = function (startTime, endTime) {
    let s = startTime.split(":");
    let e = endTime.split(":");
    return ((e[0] * 3600 + e[1] * 60 + e[2]*1) - (s[0] * 3600 + s[1] * 60 + s[2]*1));
};