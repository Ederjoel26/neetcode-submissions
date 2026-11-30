class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        /*
            97 - 122 alphabet ascii
        */
        if(s.length !== t.length) return false;

        const alphabet_s = {};
        const alphabet_t = {};
        for (let i = 97; i <= 122; i++){
            alphabet_s[i] = 0;
            alphabet_t[i] = 0;
        }

        for (let i = 0; i < s.length; i++) {
            alphabet_s[s.charCodeAt(i)]++;
        }
        for (let i = 0; i < t.length; i++) {
            alphabet_t[t.charCodeAt(i)]++;
        }

        for (let i = 97; i <= 122; i++) {
            console.log(alphabet_t[i]);
            console.log(alphabet_s[i]);
            if (alphabet_t[i] !== alphabet_s[i]) return false;
        }

        return true;
    }
}
