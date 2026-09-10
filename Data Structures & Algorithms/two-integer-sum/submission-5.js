class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let dhiraj = {};
        for(let i=0;i<nums.length;i++){
            let current = nums[i];
            let value = target - current;
            if(dhiraj[value]!==undefined){
                return [dhiraj[value], i]
            }

            dhiraj[current]=i;

        }
        return [];
    }
}
