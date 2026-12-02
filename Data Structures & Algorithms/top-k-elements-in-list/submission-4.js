class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const map = new Map();
        for (const num of nums) {
            if (map.has(num)) {
                map.set(num, map.get(num) + 1);
                continue;
            }
            map.set(num, 1);
        }

        const sort = Array.from(map).sort((a, b) => b[1] - a[1]);
        map.clear();
        sort.forEach(([key, value]) => map.set(key, value));
        const array = Array.from(map.keys());
        return array.splice(0, k);
    }
}
