function Circle(radius) {
  this.radius = radius;
}
function CicrlePrototype() {
  this.getLength = function () {
    return 2 * Math.PI * this.radius;
  };
}
Circle.prototype = new CicrlePrototype();
const circle1 = new Circle(5);
const circle2 = new Circle(10);

function BankAccount(owner, balance = 0) {
  this.owner = owner;
  this.balance = balance;
}
function BankAccountPrototype() {
  this.deposit = function (amount) {
    this.balance += amount;
  };
  this.withdraw = function (amount) {
    if (this.balance >= amount) {
      this.balance -= amount;
    } else {
      alert("Not enough money");
    }
  };
  this.getBalance = function () {
    return this.balance;
  };
}
BankAccount.prototype = new BankAccountPrototype();
const account1 = new BankAccount("Andrey");
console.log(account1);
// account1.deposit(1000);
// account1.withdraw(5000);
// console.log(account1.getBalance());

// Об'єкт phoneStorage — пам'ять телефону
// Властивості:
// totalStorage (GB)
// usedStorage (GB)
// Метод:
// getFreeSpaceGB → Рахує, скільки гігабайт вільно у GB.
// getFreeSpacePercent → Рахує, скільки гігабайт вільно у відсотках.

function PhoneStorage(totalStorage, usedStorage) {
  this.totalStorage = totalStorage;
  this.usedStorage = usedStorage;
}

function PhoneStoragePrototype(){
    this.getFreeSpaceGB = function(){
        return this.totalStorage - this.usedStorage;
    }
    this.getFreeSpacePercent = function(){
        return this.getFreeSpaceGB() * 100 / this.totalStorage
    }
}
PhoneStorage.prototype = new PhoneStoragePrototype();
const phoneStorage1 = new PhoneStorage(180, 63)
// console.log(phoneStorage1.getFreeSpaceGB());
// console.log(phoneStorage1.getFreeSpacePercent());

const grandpa = {
    name: 'Shevchenko'
}
const papa = {
    isCar: true
}
papa.__proto__=grandpa
console.log(papa.name);
const son = {
    age: 15
}
son.__proto__=papa
console.log(son.name,son.isCar);
