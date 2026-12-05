
// 1. Remove Linked List Elements (203)

function removeElements(head, val) {
    let dummy = new ListNode(0, head);
    let current = dummy;

    while (current.next) {
        if (current.next.val === val) {
            current.next = current.next.next;
        } else {
            current = current.next;
        }
    }

    return dummy.next;
}


// 2. Reverse Linked List (206)

function reverseList(head) {
    let prev = null;
    let current = head;

    while (current) {
        let next = current.next;
        current.next = prev;
        prev = current;
        current = next;
    }

    return prev;
}


// 3. Middle of the Linked List (876)

function middleNode(head) {
    let slow = head;
    let fast = head;

    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
    }

    return slow;
}


// 4. Convert Binary Number in a Linked List to Integer (1290)

function getDecimalValue(head) {
    let result = 0;

    while (head) {
        result = result * 2 + head.val;
        head = head.next;
    }

    return result;
}


// 5. Minimum Pair Removal to Sort Array I (3507)

function minimumPairRemoval(nums) {
    let count = 0;

    while (true) {
        let sorted = true;

        for (let i = 0; i < nums.length - 1; i++) {
            if (nums[i] > nums[i + 1]) {
                sorted = false;
                break;
            }
        }

        if (sorted) {
            return count;
        }

        let min = Infinity;
        let index = 0;

        for (let i = 0; i < nums.length - 1; i++) {
            let sum = nums[i] + nums[i + 1];

            if (sum < min) {
                min = sum;
                index = i;
            }
        }

        nums.splice(index, 2, min);
        count++;
    }
}
