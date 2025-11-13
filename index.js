// const p1 = new Promise((resolve) => {
//   setTimeout(() => resolve("1-promise bajarildi"), 3000);
// });

// const p2 = new Promise((resolve) => {
//   setTimeout(() => resolve("2-promise bajarildi"), 2000);
// });

// const p3 = new Promise((resolve) => {
//   setTimeout(() => resolve("3-promise bajarildi"), 1000);
// });

// Promise.race([p1, p2, p3])
//   .then((natija) => console.log("Birinchi bajarilgan:", natija))
//   .catch((xato) => console.error("Xato:", xato));

// 2-masala
// Abstrakt class
// class Animal {
//   constructor(name) {
//     if (this.constructor === Animal) {
//       throw new Error("Animal klassidan to'g'ridan-to'g'ri obyekt yaratilmaydi!");
//     }
//     this.name = name;
//   }
//   speak() {
//     throw new Error("");
//   }
// }
// class Dog extends Animal {
//   speak() {
//     return `${this.name} vov-vov deb havo qiladi`;
//   }
// }
// class Cat extends Animal {
//   speak() {
//     return `${this.name} miyov-miyov deb ovoz chiqaryapti`;
//   }
// }
// class Bird extends Animal {
//   speak() {
//     return `${this.name} chug‘ur-chug‘ur qilmoqda `;
//   }
// }
// const dog = new Dog("Rex");
// const cat = new Cat("Mushuk");
// const bird = new Bird("kaptar");
// console.log(dog.speak());
// console.log(cat.speak());
// console.log(bird.speak());

// 3-masala
// class Utils {
//   static double(n) {
//     return n * 2;
//   }
//   static triple(n) {
//     return n * 3;
//   }
//   static randomBit() {
//     return Math.round(Math.random());
//   }
// }
// console.log(Utils.double(4));     
// console.log(Utils.triple(3));     
// console.log(Utils.randomBit());   

// 4-masala
// class Person {
//     #age
//   constructor(name, age) {
//     this.name = name;    
//     this.#age = age;      
//   }
//   getAge() {
//     return this.#age;
//   }
//   setAge(newAge) {
//     if (newAge > 0 && newAge < 120) {
//       this.#age = newAge;
//     } else {
//       console.log("Noto'g'ri yosh qiymati!");
//     }
//   }
//   info() {
//     return `${this.name} ${this.#age} yoshda`;
//   }
// }
// const person = new Person("Bobur", 25);
// console.log(person.getAge())
// person.setAge(30);
// console.log(person.getAge())
// console.log(person.info())

