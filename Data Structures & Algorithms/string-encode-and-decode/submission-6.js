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
        let decoded = [];
        let i = 0;
    
        while (i < str.length) {
            let j = i;
            while (str[j] !== '#') {
                j++; // 1. Avanzar j hasta encontrar '#'
            }
    
            // 2. Convertir el substring (ej. "12") a número entero (12)
            const length = Number(str.slice(i, j));
    
            decoded.push(str.slice(j + 1, j + 1 + length));
            i = j + 1 + length;
        }
    
        return decoded;
    }
}
