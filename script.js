//Function Declaration / Expression দিয়ে calculator(a, b, operator) বানাও।
//যেখানে operator হবে +, -, *, /, %।

function calculator(a, b, operator) {
    if (operator === '+') {
        return a + b;
    } else if (operator === '-') {
        return a - b;
    } else if (operator === '*') {
        return a * b;
    } else if (operator === '/') {
        return a / b;
    } else if (operator === '%') {
        return a % b;
    } else {
        return 'Invalid operator';
    }
}
alert(calculator(10, 5, '+')); // 15
alert(calculator(10, 5, '-')); // 5
alert(calculator(10, 5, '*')); // 50
alert(calculator(10, 5, '/')); // 2
alert(calculator(10, 5, '%')); // 0
alert(calculator(10, 5, '^')); // Invalid operator
