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
Object.defineProperty(exports, "__esModule", { value: true });
//TypeScript: операторы, условия и циклы, числа
//Подготовка данных
let initData = [];
for (let i = 1; i <= 100; i++) {
    initData.push(i);
}
;
console.log(`массив initData, содержащий числа от 1 до 100 ${initData}`);
let results = [];
//Использование операторов и условий
for (let index = 0; index < initData.length; index++) {
    if (initData[index] !== undefined) {
        initData[index] += 2;
        if (initData[index] % 2 === 0) {
            results.push(initData[index]);
        }
    }
}
console.log(`Если полученное число четное, добавьте его в массив results: ${results}`);
//Создание нового массива
let squareRootResults = [];
for (let index = 0; index < results.length; index++) {
    if (results[index] !== undefined) {
        squareRootResults.push(Math.sqrt(results[index]));
    }
}
console.log(`На каждой итерации цикла, вычислите квадратный корень текущего числа, и добавьте результат в squareRootResults: ${squareRootResults}`);
//Условия и вывод данных
for (let num of squareRootResults) {
    if (num > 7) {
        console.log(`Создайте условие, которое проверяет, есть ли в squareRootResults хотя бы одно число, большее 7. Если такое число есть, выведите его в консоль ${num}`);
        break;
    }
}
;
//# sourceMappingURL=index.js.map