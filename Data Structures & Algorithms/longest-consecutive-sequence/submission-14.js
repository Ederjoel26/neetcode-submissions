class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        const set = new Set(nums);
        let longest = 0;
        for (let i = 0; i < nums.length; i++) {
            const left = nums[i] - 1;
            if (set.has(left)) continue;
            
            let counter = 1;
            while (set.has(nums[i] + counter)) counter++;
            longest = Math.max(longest, counter);
        }

        return longest;
    }
}
