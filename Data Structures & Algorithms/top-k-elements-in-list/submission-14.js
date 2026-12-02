class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const map = new Map();
        for (let i = 0; i < nums.length; i++) {
            if (map.has(nums[i])) {
                map.set(nums[i], map.get(nums[i]) + 1);
                continue;
            }
            map.set(nums[i], 1);
        }

        const sorted = Array.from(map).sort((a, b) => b[1] - a[1]);
        const arr = Array.from(new Map(sorted).keys());
        return arr.slice(0, k);
    }
}
