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
