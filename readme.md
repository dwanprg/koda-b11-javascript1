## FLOWCHART LUAS DAN KELILING LINGKARAN

```mermaid

flowchart LR

s@{ shape: sm-circ, label: "start" }
i@{ shape: lean-r, label: "r" }
p@{ shape: diamond, label: "r % 7 = 0" }
i2@{ shape: rect, label: "phi = 22/7" }
i3@{ shape: rect, label: "phi = 3.14" }
p2@{ shape: rect, label: "luas = phi * r * r" }
p3@{ shape: rect, label: "keliling = 2 * phi * r" }
o1@{ shape: lean-r, label: "luas" }
o2@{ shape: lean-r, label: "keliling" }
s2@{ shape: framed-circle, label: "stop" }

s-->i-->p
p--ya-->i2
p--tidak-->i3
i2-->p2
i3-->p2
p2-->p3
p3-->o1
o1-->o2
o2-->s2

```

## DESKRIPTIF MENGHITUNG LUAS DAN KELILING LINGKARAN

1. membuat program dengan object beserta isinya yaitu atribut dan method
2. didalam method area, circumference, dan show terdapat function.
3. didalam function terdapat proses struktur percabangan, perhitungan luas keliling, dan menampilkan hasilnya.
4. diluar object calculateCircle terdapat calculateCircle.show() untuk menampilkan hasil dari perhitungan luas dan keliling.

## DESKRIPTIF CALLBACK MENGHITUNG LUAS DAN KELILING LINGKARAN

1. membuat program dengan callback yang terdapat function.
2. function calculateCirlcle digunakan untuk proses pemilihan phi dan callback ke function lain.
3. function area dan circumference digunakan untuk proses perhitungan dan mereturn hasilnya.
4. diluar function terdapat pemanggilan function untuk menginput parameternya.

## MINITASK REMOTE REPOSITORY

1. Memberikan branch pada remote repository existing berdasarkan yang sudah dilakukan
2. Nama branch :
   - basic
   - function
   - object-with-method
   - callback
3. Push seluruh branch ke remote repository/origin
4. Menggunakan tugas javascript1 mengembalikan ke awal pembuatan


