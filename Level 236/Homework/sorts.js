// 1) Insertion Sort
// მუშაობს ისე, როგორც ბანქოს დალაგება: ყოველ ნაბიჯზე იღებს მომდევნო ელემენტს
// და სვამს თავის სწორ ადგილას უკვე დალაგებულ მარცხენა ნაწილში. დრო: O(n^2).
function insertionSort(arr) {
  const result = [...arr];
  for (let i = 1; i < result.length; i++) {
    const key = result[i];
    let j = i - 1;
    while (j >= 0 && result[j] > key) {
      result[j + 1] = result[j];
      j--;
    }
    result[j + 1] = key;
  }
  return result;
}

// 2) BogoSort
// შემთხვევითად ურევს მასივის ელემენტებს მანამ, სანამ შემთხვევით არ დალაგდება.
// საშუალო დრო: O((n+1)!), პრაქტიკაში არ გამოიყენება (მხოლოდ სასწავლო/სახალისოა).
function isSorted(arr) {
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < arr[i - 1]) return false;
  }
  return true;
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

function bogoSort(arr) {
  const result = [...arr];
  while (!isSorted(result)) {
    shuffle(result);
  }
  return result;
}

// 3) Cocktail Sort (ორმხრივი Bubble Sort)
// ერთ გავლაზე ჯერ მარცხნიდან მარჯვნივ აგდებს უდიდეს ელემენტს ბოლოში,
// შემდეგ მარჯვნიდან მარცხნივ აგდებს უმცირეს ელემენტს თავში. დრო: O(n^2).
function cocktailSort(arr) {
  const result = [...arr];
  let start = 0;
  let end = result.length - 1;
  let swapped = true;

  while (swapped) {
    swapped = false;
    for (let i = start; i < end; i++) {
      if (result[i] > result[i + 1]) {
        [result[i], result[i + 1]] = [result[i + 1], result[i]];
        swapped = true;
      }
    }
    if (!swapped) break;
    end--;

    swapped = false;
    for (let i = end; i > start; i--) {
      if (result[i] < result[i - 1]) {
        [result[i], result[i - 1]] = [result[i - 1], result[i]];
        swapped = true;
      }
    }
    start++;
  }

  return result;
}


console.log("Insertion Sort:", insertionSort([64, 34, 25, 12, 22, 11, 90]));
console.log("BogoSort:", bogoSort([3, 1, 4, 2]));
console.log("Cocktail Sort:", cocktailSort([5, 1, 4, 2, 8, 0, 2]));
