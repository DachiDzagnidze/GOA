//! first task
/**
 * @param {string} s
 * @param {character} c
 * @return {number[]}
 */
var shortestToChar = function(s, c) {
    let answer = [];
    let prev = -Infinity;

    for (let i = 0; i < s.length; i++) {
        if (s[i] === c) prev = i;
        answer[i] = i - prev;
    }

    prev = Infinity;

    for (let i = s.length - 1; i >= 0; i--) {
        if (s[i] === c) prev = i;
        answer[i] = Math.min(answer[i], prev - i);
    }

    return answer;
};

//! second task 


var threeSum = function(nums) {
    nums.sort((a, b) => a - b);

    let result = [];

    for (let i = 0; i < nums.length - 2; i++) {
        if (i > 0 && nums[i] === nums[i - 1]) continue;

        let left = i + 1;
        let right = nums.length - 1;

        while (left < right) {
            let sum = nums[i] + nums[left] + nums[right];

            if (sum === 0) {
                result.push([nums[i], nums[left], nums[right]]);

                left++;
                right--;

                while (left < right && nums[left] === nums[left - 1]) left++;
                while (left < right && nums[right] === nums[right + 1]) right--;
            }
            else if (sum < 0) {
                left++;
            }
            else {
                right--;
            }
        }
    }

    return result;
};


