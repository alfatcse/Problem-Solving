/**
 * @param {number[]} groupSizes
 * @return {number[][]}
 */
var groupThePeople = function (groupSizes) {
    const map = new Map();
    groupSizes.forEach((value, i) => {
        if (!map.has(value)) map.set(value, []);
        map.get(value).push(i);
    });
    const result = [...map].map(([value, indexes]) => ({ value, indexes }));
    result.sort((a, b) => a.value - b.value);
    let res = [];
    for (let r of result) {
        for (let i = 0; i < r.indexes.length; i += r.value) {
            res.push(r.indexes.slice(i, i + r.value));
        }
    }
    return (res);
};