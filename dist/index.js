var itIsString = 'Десять.';
console.log(itIsString);
var itIsNumber = 10;
console.log(itIsNumber);
var itIsBoolean = true;
console.log(itIsBoolean);
var itIsNothing = null;
console.log(itIsNothing);
var itWillBeSomething = undefined;
console.log(itWillBeSomething);
var itIsArray = [];
console.log(itIsArray);
var itIsStringArray = ['один', 'два', 'три'];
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
var numberArray = [58, 64, 12, 75, 11, 0, -79, 185886, 5, 16, 89, -2, -11111];
console.log('Исходный массив', numberArray);
// добавление элемента, 
numberArray.push(itIsNumber);
console.log('Массив плюс элемент', numberArray);
// удаление элемента, 
numberArray.pop();
console.log('Массив без элемента', numberArray);
// получение длины массива, 
console.log('Новая длина массива', numberArray.length);
// сортировку числового массива.
numberArray.sort(function (a, b) { return a - b; });
console.log('Отсортированный массив:', numberArray);
