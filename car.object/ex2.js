const person = {
  firstName: "henry",
  lastName: "carly",
  age: "20",
};

delete person.age;

person.city = "UB";
person.position = "working";
person.isMarried = "single";
person.getFullName = function () {
  return this.firstName + " " + this.lastName;
};
console.log(person?.getFullName());
