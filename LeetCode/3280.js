/**
 * @param {string} date
 * @return {string}
 */
var convertDateToBinary = function (date) {
    date = date.split('-');
    for(let i=0;i<date.length;i++){
        date[i]= (date[i]*1).toString(2);
    }
    return(date.join("-"));
};