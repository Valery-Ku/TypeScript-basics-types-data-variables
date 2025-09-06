"use strict";
/*let itIsString: string = 'Десять.';
console.log(itIsString);

let itIsNumber: number = 10;
console.log(itIsNumber);

let itIsBoolean: boolean = true;
console.log(itIsBoolean);

let itIsNothing: null = null;
console.log(itIsNothing);

let itWillBeSomething: undefined = undefined;
console.log(itWillBeSomething);

let itIsArray: Array<any> = [];
console.log(itIsArray);

let itIsStringArray: string[] = ['один', 'два', 'три'];
console.log(itIsStringArray);

//замена переменных
itIsString = 'Больше не десять';
console.log(itIsString);

itIsNumber = 1089;
console.log(itIsNumber);

itIsBoolean = false;
console.log(itIsBoolean);

//itIsNothing = undefined;
//console.log(itIsNothing);

//itWillBeSomething = null;
//console.log(itWillBeSomething);

itIsArray = [1, 'капуста', NaN, null, true];
console.log(itIsArray);

itIsStringArray = ['четыре', 'пять', 'шесть'];
console.log(itIsStringArray);

// массив, который содержит элементы одного типа

let numberArray: number[] = [58, 64, 12, 75, 11, 0, -79, 185886, 5, 16, 89, -2, -11111];
console.log('Исходный массив', numberArray)

// добавление элемента,
numberArray.push(itIsNumber)
console.log('Массив плюс элемент', numberArray);

// удаление элемента,
numberArray.pop();
console.log('Массив без элемента', numberArray);

// получение длины массива,
console.log('Новая длина массива', numberArray.length);

// сортировку числового массива.
numberArray.sort((a, b) => a-b);
console.log('Отсортированный массив:', numberArray);*/
//TypeScript: операторы, условия и циклы, числа
//Подготовка данных
/*let initData: number[] = [];
for (let i = 1; i<=100; i++) {initData.push(i)};
console.log(`массив initData, содержащий числа от 1 до 100 ${initData}`);

let results: number[] = [];

//Использование операторов и условий

for (let index = 0; index < initData.length; index++) {
  if (initData[index] !== undefined) {
    initData[index]! += 2;
if (initData[index]! % 2 === 0){
   results.push(initData[index]!)
}
}
}
console.log(`Если полученное число четное, добавьте его в массив results: ${results}`);

//Создание нового массива
let squareRootResults: number[] = [];
for (let index = 0; index < results.length; index++) {
  if (results[index] !== undefined) {
    squareRootResults.push(Math.sqrt(results[index]!));
  }
}
console.log(`На каждой итерации цикла, вычислите квадратный корень текущего числа, и добавьте результат в squareRootResults: ${squareRootResults}`);

//Условия и вывод данных
for (let num of squareRootResults) {if (num>7) {
console.log(`Создайте условие, которое проверяет, есть ли в squareRootResults хотя бы одно число, большее 7. Если такое число есть, выведите его в консоль ${num}`)
break;
}};*/
//Функции в TypeScript
//1. Функция расчета двойного факториала
let yourNum = prompt(`Введите число n (n>=0).`);
const num = Number(yourNum);
const doubleN = (num) => {
    if (yourNum === null) {
        alert('Ввод отменён.');
    }
    else if (num < 0 || isNaN(num) || yourNum.trim() === '') {
        alert(`Введите корректное значение n>=0`);
        yourNum = prompt(`Введите число n (n>=0).`);
        doubleN(Number(yourNum));
        return;
    }
    else {
        alert(`Результаты в консоли.`);
        if (num === 0 || num === 1) {
            console.log(`Двойной факториал: ${num}!! = 1`);
            return;
        }
        let result = num;
        let i = num - 2;
        while (i > 0) {
            result *= i;
            i -= 2;
        }
        console.log(`Двойной факториал: ${num}!! = ${result}.`);
    }
};
doubleN(num);
//2. Функция с rest параметрами
let input = [5, "гора", 17, 327, "0", "семь", -3, "5/7", 0.75];
const arrFunction = (...input) => {
    let resultArr = [];
    for (let item of input) {
        if (typeof (item) === "number") {
            resultArr.push(item);
        }
    }
    console.log("Массив только чисел из предоставленных аргументов", resultArr);
    return resultArr;
};
arrFunction(...input);
function calculate(operand, num1, num2) {
    if (typeof operand === "string" && typeof num1 === "number" && typeof num2 === "number") {
        let math;
        switch (operand) {
            case "+":
                math = num1 + num2;
                break;
            case "-":
                math = num1 - num2;
                break;
            case "*":
                math = num1 * num2;
                break;
            case "/":
                if (num2 === 0) {
                    console.log("На ноль делить нельзя");
                    return;
                }
                else {
                    math = num1 / num2;
                }
                break;
            default:
                console.log("Неподдерживаемый оператор");
                return;
        }
        return math;
    }
    else if (Array.isArray(operand) && Array.isArray(num1)) {
        if (num1.length !== operand.length + 1) {
            console.log("Количество операторов должно быть на 1 меньше количества чисел");
            return;
        }
        let numbers = [...num1];
        let operators = [...operand];
        for (let i = 0; i < operators.length;) {
            if (operators[i] === "*" || operators[i] === "/") {
                if (operators[i] === "/" && numbers[i + 1] === 0) {
                    throw new Error("Деление на ноль");
                }
                numbers[i] = operators[i] === "*" ? numbers[i] * numbers[i + 1] : numbers[i] / numbers[i + 1];
                numbers.splice(i + 1, 1);
                operators.splice(i, 1);
            }
            else {
                i++;
            }
        }
        let result = numbers[0];
        for (let i = 0; i < operators.length; i++) {
            if (operators[i] === "+") {
                result += numbers[i + 1];
            }
            else if (operators[i] === "-") {
                result -= numbers[i + 1];
            }
            else {
                console.log("Неподдерживаемый оператор");
                return;
            }
        }
        return result;
    }
    else {
        console.log("Неверный ввод");
        return;
    }
}
console.log(calculate("+", 10, 5));
console.log(calculate(["+", "-", "/"], [10, 2, 3, 2]));
//5. Функции высшего порядка
//Задан массив чисел. Создайте функцию высшего порядка applyOperation, 
// которая принимает массив чисел и функцию операции и возвращает новый массив, 
// к элементам которого применяет операцию. Например, функция applyOperation 
//(arr, double) должна вернуть массив, где каждое число умножено на 2. 
// Попробуйте использовать applyOperation со встроенным методом.map ().
let newArrNumbers = [1, 2, 17, 44, 99, 7, 101, 1984, -10];
function double(x) {
    x *= 2;
    return x;
}
;
function applyOperation(arr, operation) {
    return arr.map(operation);
}
console.log(applyOperation(newArrNumbers, double));
//# sourceMappingURL=index.js.map