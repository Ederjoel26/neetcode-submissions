class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let encoded = '';
        for (let i = 0; i < strs.length; i++) {
            encoded += `${strs[i].length}#${strs[i]}`;
        }
        return encoded;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        let decode = [];
        let i = 0;
        while (i < str.length) {
            let j = i;
            while (str[j] !== '#') {
                j++;
            }
            const length = Number(str.slice(i, j));
            // j+1 after '#'
            // j+i+length takes the length of the word 
            const word = str.slice(j + 1, j + 1 + length);
            console.log(word);
            decode.push(word);
            i = j + 1 + length;
        }
        return decode;
    }
}
