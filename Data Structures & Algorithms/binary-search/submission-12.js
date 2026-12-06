class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        let left = 0;
        let right = nums.length;
        while (left < right) {
            const middle = left + Math.floor((right - left) / 2);
            if (nums[middle] === target) return middle;
            else if (nums[middle] < target) left = middle + 1;
            else if (nums[middle] > target) right = middle; 
        }

        return -1;
    }
}
