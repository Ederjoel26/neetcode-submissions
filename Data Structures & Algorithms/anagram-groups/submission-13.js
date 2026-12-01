class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const groupAnagrams = new Map();
        for (let i = 0; i < strs.length; i++){
            // 97 - 122 a-z
            const alpha = new Array(26).fill(0);
            for (let x = 0; x < strs[i].length; x++) {
                const letter = strs[i].charCodeAt(x);
                alpha[letter-97] += 1; 
            }
            const identify = alpha.join('#');
            if (!groupAnagrams.has(identify)) {
                groupAnagrams.set(identify, []);
            }

            groupAnagrams.get(identify).push(strs[i]);
        }
        return Array.from(groupAnagrams.values());
    }
}
