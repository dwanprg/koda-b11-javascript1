//callback lingkaran
function calculateCirlcle(r, cb) {
  let pi;
  if (r % 7 === 0) {
    pi = 22 / 7;
  } else {
    pi = 3.14;
  }
  console.log(cb(r, pi));
}

function area(r, pi) {
  let area = pi * r * r;
  return area;
}

function circumference(r, pi) {
  let circumference = 2 * pi * r;
  return circumference;
}

calculateCirlcle(7, area); // Result Area
calculateCirlcle(7, circumference); // Result Circumference






//===================================================================================================
//minitask
// const calculateCircle = {
//   r: 7,
//   pi: function () {
//     let pi;
//     if (this.r % 7 === 0) {
//       pi = 22 / 7;
//     } else {
//       pi = 3.14;
//     }
//     return pi;
//   },
//   area: function () {
//     let area = this.pi() * this.r * this.r;
//     return area;
//   },
//   circumference: function () {
//     let circumference = 2 * this.pi() * this.r;
//     return circumference;
//   },
//   show: function () {
//     console.log("Area = " + this.area());
//     console.log("Circumference = " + this.circumference());
//   },
// };
// calculateCircle.show();
// calculateCircle.r = 14;
// calculateCircle.show();
// calculateCircle.r = 10;
// calculateCircle.show();

//minitask
// function calculateArea(r) {
//   let pi;
//   if (r % 7 === 0) {
//     pi = 22 / 7;
//   } else {
//     pi = 3.14;
//   }
//   let area = pi * r * r;
//   return area;
// }

// function calculateCircumference(r) {
//   let pi;
//   if (r % 7 === 0) {
//     pi = 22 / 7;
//   } else {
//     pi = 3.14;
//   }
//   let circumference = 2 * pi * r;
//   return circumference;
// }
// console.log("Area = " + calculateArea(5));
// console.log("Circumference = " + calculateCircumference(7));

//minitask
// function calculateArea(r) {
//   let pi;
//   if (r % 7 === 0) {
//     pi = 22 / 7;
//   } else {
//     pi = 3.14;
//   }
//   let area = pi * r * r;
//   return area;
// }

// function calculateCircumference(r) {
//   let pi;
//   if (r % 7 === 0) {
//     pi = 22 / 7;
//   } else {
//     pi = 3.14;
//   }
//   let circumference = 2 * pi * r;
//   return circumference;
// }
// console.log("Area = " + calculateArea(5));
// console.log("Circumference = " + calculateCircumference(7));

//minitask
// const r = 7;
// let pi;
// if (r % 7 === 0) {
//   pi = 22 / 7;
// } else {
//   pi = 3.14;
// }
// let luas = pi * r * r;
// let keliling = 2 * pi * r;
// console.log("Luas : " + luas);
// console.log("Keliling : " + keliling);
