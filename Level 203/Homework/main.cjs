
function multiply(a, b) {
    return [
        [a[0][0] * b[0][0] + a[0][1] * b[1][0],
         a[0][0] * b[0][1] + a[0][1] * b[1][1]],

        [a[1][0] * b[0][0] + a[1][1] * b[1][0],
         a[1][0] * b[0][1] + a[1][1] * b[1][1]]
    ];
}

function power(matrix, n) {
    if (n === 1) return matrix;

    if (n % 2 === 0) {
        const half = power(matrix, n / 2);
        return multiply(half, half);
    } else {
        return multiply(matrix, power(matrix, n - 1));
    }
}

function fib(n) {
    if (n === 0) return 0;

    const base = [
        [1, 1],
        [1, 0]
    ];

    const result = power(base, n);

    return result[1][0];
}

console.log(fib(50));