class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const groupAnagrams = {};
        for (let i = 0; i < strs.length; i++){
            // 97 - 122 a-z
            const alpha = new Array(27).fill(0);
            for (let x = 0; x < strs[i].length; x++) {
                const letter = strs[i].charCodeAt(x);
                alpha[letter-97] += 1; 
            }
            const identify = alpha.join('#');
            groupAnagrams[identify] = groupAnagrams[identify] 
                ? [...groupAnagrams[identify], strs[i]]
                : groupAnagrams[identify] = [strs[i]];
        }
        
        const result = [];
        for (const an in groupAnagrams) {
            const group = [];
            for (const a of groupAnagrams[an]) {
                group.push(a);
            }
            result.push(group);
        }

        return result;
    }
}
