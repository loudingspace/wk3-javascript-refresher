// this is a playground for experimenting with the javascript pieces which are gone over
// in the js refresher
// console.log("hello");

a = ["a", "b", "c"];

// for (i in a) {
//   console.log(i);
// }

// console.log(a[2]);

newA = a;
newerA_dict = { ...a };
newerA_list = [...a];

a[2] = "chocolate";

console.log(a, newA);

newA === a ? console.log("identical") : console.log("nope");

b = ["a", "b", "chocolate"];

b === a ? console.log("identical") : console.log("nope"); // has same contents but is actually different

console.log(newerA_dict, typeof newerA_dict);
console.log(newerA_list, typeof newerA_list);

for (i in a) {
  console.log(i);
}

for (i of a) {
  console.log(i);
}

newerA_list.push("banana");

console.log(newerA_list);

// newerA_dict.push("this won't work");

// console.log(newerA_dict);

l = Object.keys(newerA_dict).length;
newerA_dict[l] = "mango";
console.log(newerA_dict);

// spread operator creates a new version according to the datatype you give it
// you can also use array destructuring, but you seem to need to know exactly what's going to be in it

[a, b, c, d] = Object.values(newerA_dict);

console.log(a, b, c, d);

for (key in newerA_dict) {
  console.log(`${key}-----${newerA_dict[key]}`);
  key > 1 ? console.log("\tkey is greater than 1") : null;
}

// functions
function test(color, age) {
  console.log(color, age);
}

test("green", 24);
test("black");

function test(color = "red", age = 3) {
  console.log(color, age);
  return [color, age];
}

test("green", 24);
test("black");
test();

result = test("maroon", 100);

[a, b] = result;
console.log("destructure", a, b);

// arrow functions
// they are anonymous so you must assign them to a variable

a = () => {
  return 5;
};

console.log(a());

test = (param1, param2) => [param1 * 2, param2 * 3];

console.log(test(1, 2));

const test2 = () => "test";

console.log(test2());

// map method

d = [1, 2, 3];

g = d.map((item) => item);

console.log(g);

// map allows you to clone all the elements of an object

const products = [
  { name: "Laptop", price: 1000 },
  { name: "Mouse", price: 25 },
  { name: "Keyboard", price: 45 },
  { name: "Monitor", price: 200 },
];

const cheapProductNames = products
  .filter((item) => item.price < 50) // Step 1: Keep only Mouse and Keyboard
  .map((item) => item.name); // Step 2: Grab just the names

console.log(cheapProductNames);
// Output: ["Mouse", "Keyboard"]

// in Javascript all datatypes aside from primitives are Objects

const car = new Object();

const car2 = Object.create({}); // you need the empty paranthesis

console.log(car, car2);

const car3 = {
  color: "blue",
  "the color": "red",
};

console.log(car3.color, car3["the color"]);

car3.newproperty = "sand";

console.log(car3.newproperty);

console.log(car3);

delete car3.newproperty;

console.table(car3);

// objects - including arrays and lists - are all passed by reference, so you need
// to create copies of them with map() or [... name] to not affect the new one

const car4 = {
  start: function () {
    console.log("Car engine started");
  },
};

car4.start();

const car5 = {
  brand: "Ford",
  model: "Fiesta",
  goTo: function (destination) {
    console.log(`Going to ${destination}`);
  },
};

car5.goTo("Scotland");
