class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        const isDigit = (digit) => digit >= 48 && digit <= 57;
        const isUpperCase = (char) => char >= 65 && char <= 90;
        const isLowerCase = (char) => char >= 97 && char <= 122;
        const isValidCharacter = (char) => isDigit(char) || isUpperCase(char) || isLowerCase(char);

        let left = 0; 
        let right = s.length - 1;

        while (left < right) {
            console.log(s[left], isValidCharacter(s.charCodeAt(left)));
            console.log(s[right], isValidCharacter(s.charCodeAt(right)));
            if (!isValidCharacter(s.charCodeAt(left))) { left++; continue; }
            if (!isValidCharacter(s.charCodeAt(right))) { right--; continue; }

            console.log(s[left].toLowerCase());
            console.log(s[right].toLowerCase());
            if (s[left].toLowerCase() !== s[right].toLowerCase()) return false;

            left++;
            right--;
        }

        return true;
    }
}
