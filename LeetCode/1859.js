/**
 * @param {string} s
 * @return {string}
 */
var sortSentence = function(s) {
    let words=s.split(" ");
    let res=Array(words.length).fill("");
    for(let w of words){
        let i=w.slice(-1);
        res[i*1-1]=w.slice(0,w.length-1)
    }
    return (res.join(" "))
};