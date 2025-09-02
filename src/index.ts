let itIsString: string = 'Десять.';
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
console.log('Отсортированный массив:', numberArray);
