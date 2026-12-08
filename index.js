//function lingkaran
function calculateArea(r) {
  let pi;
  if (r % 7 === 0) {
    pi = 22 / 7;
  } else {
    pi = 3.14;
  }
  area = pi * r * r;
  return area;
}

function calculateCircumference(r) {
  let pi;
  if (r % 7 === 0) {
    pi = 22 / 7;
  } else {
    pi = 3.14;
  }
  circumference = 2 * pi * r;
  return circumference;
}
console.log("Area = " + calculateArea(5));
console.log("Circumference = " + calculateCircumference(7));


//javascript 1
// const r = 7;
// let pi;
// if (r % 7 === 0) {
//   pi = 22 / 7;
// } else {
//   pi = 3.14;
// }
// const luas = pi * r * r;
// const keliling = 2 * pi * r;
// console.log("Luas : " + luas);
// console.log("Keliling : " + keliling);
