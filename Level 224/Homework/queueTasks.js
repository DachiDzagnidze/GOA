// 1. ცარიელი queue მასივი და 10, 20, 30, 40, 50-ის დამატება
const queue1 = [];
queue1.push(10, 20, 30, 40, 50);
console.log("1) Queue:", queue1);

// 2. პირველი ელემენტის ამოღება
const queue2 = [10, 20, 30, 40, 50];
const first = queue2.shift();
console.log("2) ამოღებული პირველი ელემენტი:", first);

// 3. FIFO-ის შემოწმება
const queue3 = [];
queue3.push("Giorgi");
queue3.push("Nika");
queue3.push("Luka");
console.log("3) FIFO:");
while (queue3.length > 0) {
  console.log("  ამოღებული:", queue3.shift());
}

// 4. ახალი ელემენტის დამატება ბოლოში
const queue4 = [10, 20, 30];
queue4.push(40);
console.log("4) საბოლოო Queue:", queue4);

// 5. ორი ელემენტის ამოღება
const queue5 = [10, 20, 30, 40, 50];
queue5.shift();
queue5.shift();
console.log("5) დარჩენილი Queue:", queue5);
