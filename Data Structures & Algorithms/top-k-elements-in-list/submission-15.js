class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const map = new Map();
        for (let i = 0; i < nums.length; i++) {
            if (!map.has(nums[i])) {
                map.set(nums[i], 0);
            }
            const value = map.get(nums[i]);
            map.set(nums[i], value + 1);
        }

        const array = Array.from(map);
        array.sort((a, b) => b[1] - a[1]);
        const mapA = new Map(array);
        return Array.from(mapA.keys()).slice(0, k);
    }
}
