const levels = [

  /* =========================
     1. 和的平方公式
     (a+b)^2 = a^2+2ab+b^2
  ========================= */
  {
    type: "formula",
    question: `
      展開公式：<br><br>
      (x + 3)² = ?
    `,
    xp: 10,
    inputs: [
      {
        label: "答案",
        answers: [
          "x²+6x+9",
          "x^2+6x+9"
        ]
      }
    ]
  },

  /* =========================
     2. 差的平方公式
     (a-b)^2
  ========================= */
  {
    type: "formula",
    question: `
      展開公式：<br><br>
      (x - 4)² = ?
    `,
    xp: 10,
    inputs: [
      {
        label: "答案",
        answers: [
          "x²-8x+16",
          "x^2-8x+16"
        ]
      }
    ]
  },

  /* =========================
     3. 平方差
     (a+b)(a-b)
  ========================= */
  {
    type: "formula",
    question: `
      計算：<br><br>
      (x + 5)(x - 5) = ?
    `,
    xp: 10,
    inputs: [
      {
        label: "答案",
        answers: [
          "x²-5²",
          "x²-5^2",
          "x²-25",
          "x^2-25"
        ]
      }
    ]
  },

  /* =========================
     4. 等差數列
     an = a1 + (n-1)d
  ========================= */
  {
    type: "sequence",
    question: `
      已知等差數列：<br>
      a₁ = 2，d = 3<br><br>
      求第 8 項 a₈
    `,
    xp: 15,
    inputs: [
      {
        label: "a₈",
        answers: ["23"]
      }
    ]
  },

  /* =========================
     5. 等差級數
     Sn
  ========================= */
  {
    type: "sequence",
    question: `
      等差數列：<br>
      a₁ = 3，d = 2<br>
      n = 6<br><br>
      求 S₆
    `,
    xp: 15,
    inputs: [
      {
        label: "S₆",
        answers: ["48"]
      }
    ]
  },

  /* =========================
     6. 線型函數
     f(x)=ax+b
  ========================= */
  {
    type: "function",
    question: `
      已知：<br>
      f(x) = 3x + 2<br><br>
      求 f(4)
    `,
    xp: 15,
    inputs: [
      {
        label: "f(4)",
        answers: ["14"]
      }
    ]
  },

  /* =========================
     7. 一元二次方程式
  ========================= */
  {
    type: "equation",
    question: `
      解方程式：<br><br>
      x² - 5x + 6 = 0
    `,
    xp: 20,
    inputs: [
      {
        label: "第一根",
        answers: ["2"]
      },
      {
        label: "第二根",
        answers: ["3"]
      }
    ]
  },

  /* =========================
     8. 畢氏定理
  ========================= */
  {
    type: "triangle",
    question: `
      直角三角形：<br>
      一股 = 6<br>
      一股 = 8<br><br>
      求斜邊
    `,
    triangle: {
      left: "6",
      bottom: "8",
      hyp: "?"
    },
    xp: 20,
    inputs: [
      {
        label: "斜邊",
        answers: ["10"]
      }
    ]
  },

  /* =========================
     9. 圓面積
  ========================= */
  {
    type: "circle",
    question: `
      半徑 r = 7<br>
      π = 22/7<br><br>
      求圓面積
    `,
    circle: {
      radius: "7"
    },
    xp: 20,
    inputs: [
      {
        label: "面積",
        answers: ["154"]
      }
    ]
  },

  /* =========================
     10. 扇形面積
  ========================= */
  {
    type: "sector",
    question: `
      扇形：<br>
      半徑 = 6<br>
      圓心角 = 90°<br>
      π = 3.14<br><br>
      求扇形面積
    `,
    sector: {
      radius: "6",
      angle: "90°"
    },
    xp: 25,
    inputs: [
      {
        label: "面積",
        answers: ["28.26"]
      }
    ]
  }

];