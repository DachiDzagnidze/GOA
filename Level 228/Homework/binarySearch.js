/*
2) რა არის Binary Search (ბინარული ძებნა)?
Binary Search არის სწრაფი ძებნის ალგორითმი, რომელიც მუშაობს მხოლოდ დალაგებულ (sorted) მასივზე.
ყოველ ნაბიჯზე ის ამოწმებს მასივის შუა ელემენტს:
- თუ შუა ელემენტი ტოლია საძიებო მნიშვნელობის, აბრუნებს მის ინდექსს.
- თუ საძიებო მნიშვნელობა ნაკლებია შუა ელემენტზე, ძებნა გრძელდება მხოლოდ მარცხენა ნახევარში.
- თუ მეტია, ძებნა გრძელდება მხოლოდ მარჯვენა ნახევარში.
მისი დროის სირთულეა O(log n).
*/

// 3) Binary Search რეკურსიით
function binarySearchRecursive(arr, target, left = 0, right = arr.length - 1) {
  if (left > right) return -1;

  const mid = Math.floor((left + right) / 2);

  if (arr[mid] === target) return mid;
  if (arr[mid] < target) {
    return binarySearchRecursive(arr, target, mid + 1, right);
  }
  return binarySearchRecursive(arr, target, left, mid - 1);
}

// 4) Binary Search იტერაციულად (while ციკლით)
function binarySearchIterative(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) return mid;
    if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
}

// ტესტირება
const numbers = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91];
console.log("Recursive (23):", binarySearchRecursive(numbers, 23));
console.log("Iterative (56):", binarySearchIterative(numbers, 56));
console.log("Not found (10):", binarySearchIterative(numbers, 10));
