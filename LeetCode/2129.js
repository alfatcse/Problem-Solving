/**
 * @param {string} title
 * @return {string}
 */
var capitalizeTitle = function (title) {
    title = title.toLowerCase();
    const chars = title.split(' ');
    for (let i = 0; i < chars.length; i++) {
        if (chars[i].length > 2) {
            chars[i] = (chars[i].charAt(0).toUpperCase()
                + chars[i].slice(1));
        }
    }
    title = chars.join(' ');
    return (title);
};