//function
function hitungLuas(r) {
  if (r % 7 === 0) {
    pi = 22 / 7;
  } else {
    pi = 3.14;
  }
  luas = pi * r * r;
  return luas;
}

function hitungKeliling(r) {
  if (r % 7 === 0) {
    pi = 22 / 7;
  } else {
    pi = 3.14;
  }
  keliling = 2 * pi * r;
  return keliling;
}
console.log("Luas = " + hitungLuas(5));
console.log("Keliling = " + hitungKeliling(7));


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
