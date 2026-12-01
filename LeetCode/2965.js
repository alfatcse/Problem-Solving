/**
 * @param {number[][]} grid
 * @return {number[]}
 */
var findMissingAndRepeatedValues = function(grid) {
    let total=[];
    for(let g of grid){
        total.push(...g)
    }
    //total=total.sort((a,b)=>a-b);
    //console.log(total)
    let o=Array(total.length+1).fill(0);
    let missing=0;
    let double=0;
    
    for(let i=0;i<total.length;i++){
        o[total[i]]+=1;
        if(!total.includes(i+1))
        {
            missing=i+1;
        }
        if(o[total[i]]===2)
        {
            double=total[i];
        }
    }
    return [double,missing];
};