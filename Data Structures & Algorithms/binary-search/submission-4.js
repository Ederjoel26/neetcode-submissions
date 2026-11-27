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
            const middle = Math.floor((left + right) / 2);
            if (nums[middle] === target) {
                return middle;
            } else if (nums[middle] > target) {
                right = middle;
            } else if (nums[middle] < target) {
                left = middle +1;
            }
        }

        return -1;
    }
}




