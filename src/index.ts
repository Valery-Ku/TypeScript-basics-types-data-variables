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
/*let yourNum:string | null = prompt(`Введите число n (n>=0).`);

const num:number = Number(yourNum);

const doubleN = (num: number) => {if (yourNum === null) {alert('Ввод отменён.');
} else
  if (num < 0 || isNaN(num)||yourNum.trim() === '') {
    alert(`Введите корректное значение n>=0`);
    yourNum = prompt(`Введите число n (n>=0).`);
    doubleN(Number(yourNum));
       return;}
else {
   alert(`Результаты в консоли.`); 
 if (num === 0 || num === 1) {
    console.log(`Двойной факториал: ${num}!! = 1`);
    return;
  }
  
let result:number = num;
let i = num - 2;
  while (i>0) {
  result *= i;
  i-=2;
  }
  console.log(`Двойной факториал: ${num}!! = ${result}.`)
}}

doubleN(num);

//2. Функция с rest параметрами
let input: Array<string|number> = [5, "гора", 17, 327, "0", "семь", -3, "5/7", 0.75]

const arrFunction = (...input: Array<string | number>) => {
  let resultArr: number[] = [];
  for (let item of input) {
    if (typeof(item) ==="number") {
resultArr.push(item)
    }
  }
  console.log("Массив только чисел из предоставленных аргументов", resultArr);
  return resultArr
};

arrFunction(...input);

//3. Перегрузка функций
function calculate (operand:string, num1: number, num2: number): number;
function calculate (operand:string[], num1: number[]): number;

//let calculate = (operand: string, arg1: number | number[], arg2?: number) => {...};

function calculate(operand: string, num1: number, num2: number): number;
function calculate(operand: string[], num1: number[]): number;

function calculate(operand: any, num1: any, num2?: any): any {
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
        } else {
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

    for (let i = 0; i < operators.length; ) {
      if (operators[i] === "*" || operators[i] === "/") {
        if (operators[i] === "/" && numbers[i + 1] === 0) {
          throw new Error("Деление на ноль");
        }
        numbers[i] = operators[i] === "*" ? numbers[i] * numbers[i + 1] : numbers[i] / numbers[i + 1];
        numbers.splice(i + 1, 1);
        operators.splice(i, 1);
      } else {
        i++;
      }
    }

    let result = numbers[0];
    for (let i = 0; i < operators.length; i++) {
      if (operators[i] === "+") {
        result += numbers[i + 1];
      } else if (operators[i] === "-") {
        result -= numbers[i + 1];
      } else {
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

let newArrNumbers: number[] = [1, 2, 17, 44, 99, 7, 101, 1984, -10];

function double (x: number): number {
x*=2;
return x
};

function applyOperation (arr:number[], operation: (x: number) => number): number[] {
    return arr.map(operation);
}

console.log(applyOperation(newArrNumbers, double));*/


//TypeScript: объединение типов, работа с объектами, обобщения

//1. Напишите обобщенную функцию findElement, которая принимает массив и искомый элемент.

const numbers = [1, 2, 3, 4, 5];
const target = 3;

function findElement<T>(arr: T[], i: T): number {
    const result = arr.indexOf(i);
    return result; 
  }

const index = findElement(numbers, target);
console.log(`Индекс элемента ${target} в массиве: ${index}`);

//2. Напишите обобщенную функцию mergeObjects, которая принимает два объекта и объединяет их в один.

const person1 = { name: 'Alice', age: 30 };
const person2 = { age: 25, city: 'New York' };

function mergeObjects<T, U>(obj1: T, obj2: U): T & U {
  return { ...obj1, ...obj2 }; 
}

const mergedPerson = mergeObjects(person1, person2);
console.log(mergedPerson); // Результат: { name: 'Alice', age: 25, city: 'New York' }