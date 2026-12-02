class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const array = Array.from({ length: nums.length + 1}, () => []);

        const map = new Map();
        for (let i = 0; i < nums.length; i++) {
            if (map.has(nums[i])) {
                map.set(nums[i], map.get(nums[i]) + 1);
                continue;
            }
            map.set(nums[i], 1);
        }

        map.forEach((v, k) => {
            array[v].push(k);
        });

        const res = [];
        for (let i = array.length - 1; i >= 0; i--) {
            for (let x = 0; x < array[i].length; x++) {
                res.push(array[i][x]);

                if (res.length === k) return res;
            }
        }

        return [];
    }
}
