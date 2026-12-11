/**
 * @param {string} word1
 * @param {string} word2
 * @return {string}
 */
var mergeAlternately = function(word1, word2) {
    let min=Math.min(word1.length,word2.length);
    let res="";
    for(let i=0;i<min;i++){
        res+=word1[i];
        res+=word2[i];
    }
    if(min===word1.length){
        res+=(word2.slice(min,word2.length))
    }else{
        res+=(word1.slice(min,word1.length))
    }
    return(res)
};