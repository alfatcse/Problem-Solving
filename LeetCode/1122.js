/**
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @return {number[]}
 */
var relativeSortArray = function (arr1, arr2) {
    let include = [];
    let notInclude = [];
    let res = [];
    for (let a of arr1) {
        if (arr2.includes(a)) include.push(a);
        else notInclude.push(a);
    }
    for (let a of arr2) {
        for (let b of include) {
            if (a === b) {
                res.push(a);
            }
        }
    }
    notInclude.sort((a,b)=>a-b);
    return ([...res, ...notInclude]);
};