class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let map = {};
        for(let i=0;i<nums.length;i++){
            let current = nums[i];
            let value = target - current;
            if(map[value]!==undefined){
                return [map[value], i]
            }

            map[current]=i;

        }
        return [];
    }
}
