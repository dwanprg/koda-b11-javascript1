//method lingkaran
const calculateCircle = {
  name: "Cicle",
  r: 7,
  pi: function () {
    let pi;
    if (this.r % 7 === 0) {
      pi = 22 / 7;
    } else {
      pi = 3.14;
    }
    return pi;
  },
  area: function () {
    area = this.pi() * this.r * this.r;
    return area;
  },
  circumference: function () {
    circumference = 2 * this.pi() * this.r;
    return circumference;
  },
  show: function () {
    console.log("Area = " + this.area());
    console.log("Circumference = " + this.circumference());
  },
};

calculateCircle.show();

//minitask
// function calculateArea(r) {
//   let pi;
//   if (r % 7 === 0) {
//     pi = 22 / 7;
//   } else {
//     pi = 3.14;
//   }
//   area = pi * r * r;
//   return area;
// }

// function calculateCircumference(r) {
//   let pi;
//   if (r % 7 === 0) {
//     pi = 22 / 7;
//   } else {
//     pi = 3.14;
//   }
//   circumference = 2 * pi * r;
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
//   area = pi * r * r;
//   return area;
// }

// function calculateCircumference(r) {
//   let pi;
//   if (r % 7 === 0) {
//     pi = 22 / 7;
//   } else {
//     pi = 3.14;
//   }
//   circumference = 2 * pi * r;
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
// const luas = pi * r * r;
// const keliling = 2 * pi * r;
// console.log("Luas : " + luas);
// console.log("Keliling : " + keliling);
