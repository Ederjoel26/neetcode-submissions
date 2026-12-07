class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let res = '';
        for (let i = 0; i < strs.length; i++) {
            res += `${strs[i].length}#${strs[i]}`;
        }
        return res;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        let i = 0;
        let decoded = [];
        while (i < str.length) {
            let j = i;
            while (str[j] !== '#') {
                j++;
            }

            const length = Number(str.slice(i, j));
            const word = str.slice(j + 1, j + 1 + length);
            decoded.push(word);
            i = j + 1 + length;
        }
        return decoded;
    }
}
