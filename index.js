function lingkaran(r) {
  if (r % 7 === 0) {
    pi = 22 / 7;
  } else {
    pi = 3.14;
  }
  luas = pi * r * r;
  keliling = 2 * pi * r;
  return "Luas : " + luas + ", " + "Keliling : " + keliling;
}
console.log(lingkaran(5));

//minitask 1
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
