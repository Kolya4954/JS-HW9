// // Task 1
// function logItems (array){
//     for (let i = 0; i < array.length; i += 1) {
//      console.log(`${i + 1} - ${array[i]}`);
     
//     }
// }
// console.log(logItems(["Mango", "Poly", "Ajax"]));

function logItems(array) {
    for (let i = 0; i < array.length; i+=1) {
        console.log(`${i+1} - ${array[i]}`);
    }
}
console.log(logItems(['Mango', 'Poly', 'Ajax']));







// Напиши скрипт підрахунку вартості гравіювання прикрас. Для цього створи функцію calculateEngravingPrice(message, pricePerWord) приймаючу рядок (в рядку будуть тільки слова і прогалини) і ціну гравіювання одного слова, і повертає ціну гравіювання всіх слів в рядку.

function calculateEngravingPrice (message, pricePerWord){
    const word = message.split(" ")

    const howMuchWords = word.length

    return howMuchWords * pricePerWord
}

console.log(calculateEngravingPrice("hello Kolya!", 2));



// Напиши функцію findLongestWord(string), яка приймає параметром довільний рядок (в рядку будуть тільки слова і прогалини) і повертає найдовше слово в цьому рядку.

let array = ["hello", "js", "Poly", "Mango", "yogurt"]


function findLongestWord(string){
  
    let longest = string[0]
    for(const wordd of string){
        if(wordd > longest){
            longest = wordd
        }
    }
    return longest 
}
console.log(findLongestWord(array));





// Напиши функцію formatString(string) яка приймає рядок і форматує його якщо необхідно.



// Якщо довжина рядка не перевищує 40 символів, функція повертає її в початковому вигляді.
// Якщо довжина більше 40 символів, то функція обрізає рядок до 40-ка символів і додає в кінець рядка три крапки '...', після чого повертає укорочену версію.



 function formatString(string){
    console.log(string.length);
    if (string.length <= 40) {
        return string;
    }
    else {
        const cut = string.slice(0,40)+"..."
       return cut;
        
    }
}



console.log(formatString("Lorem, ipsum dolor sit amet consectetur adipisicing elit. Earum aut veritatis sapiente ratione asperiores, eveniet ut voluptas odit doloremque vitae officia perferendis minus voluptate impedit numquam sequi culpa repellat adipisci?"));







// Напиши функцію checkForSpam(message), приймаючу 1 параметр message — рядок. Функція перевіряє її на вміст слів spam і sale. Якщо знайшли заборонене слово, то функція повертає true, якщо заборонених слів немає функція повертає false. Слова в рядку можуть бути в довільному регістрі.



function checkForSpam(message) {
    if (message.includes("spam") && message.includes("sale")) {
        return true;
    }
    else{
        return false;
    }
}
console.log(checkForSpam("My inbox is full of spam about a huge sale."));
console.log(checkForSpam("the sunset is so beautifull"));



// Напиши скрипт з наступним функціоналом:



// При завантаженні сторінки користувачеві пропонується в prompt ввести число. Введення зберігається в змінну input і додається в масив чисел numbers.
// Операція введення числа користувачем і збереження в масив триває до тих пор, пір, поки користувач не натисне Cancel в prompt.
// Після того як користувач припинив введення натиснувши Cancel, якщо масив не порожній, необхідно порахувати суму всіх елементів масиву і записати її в змінну total. Використовуй цикл for або for...of. Після чого в консоль виведи рядок 'Загальна сума чисел дорівнює [сума]'.


// 🔔 Робити перевірку того, що користувач ввів саме число, а не довільний набір символів, не обов'язково. Якщо хочеш, в разі некоректного введення, показуй alert з текстом 'Було введено не число, попробуйте ще раз', при цьому результат promptзаписувати в масив чисел не потрібно, після чого знову користувачеві пропонується ввести число в prompt.





let input;
const numbers = [];
let total = 0;

do {
    input = prompt("Введіть число");
    if (input === null) {
        break;
    }
    if (isNaN(input)) {
        alert("Було введено не число, попробуйте ще раз")
        continue;
    }
    const number = Number(input);
    numbers.push(number);

} while (true);

if (numbers.length > 0) {
    for (let i = 0; i < numbers.length; i++) {
        total += numbers[i];
        
    }
    console.log(`Загальна сума чисел дорівнює ${total}`);
    
}