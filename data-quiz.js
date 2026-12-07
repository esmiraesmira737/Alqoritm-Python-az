/* ==========================================================================
   PyDİM — İnteraktiv DİM Test Tapşırıqları (28 sual: Qapalı və Açıq)
   ========================================================================== */

(function (global) {
  global.QUIZ_QUESTIONS = [
    {
      id: "q1",
      category: "Əsaslar",
      type: "mcq",
      question: "Aşağıdakı proqramın icrasından sonra ekrana nə çap olunar?",
      code: `a = 17
b = 5
print(a // b, a % b, sep="-")`,
      options: ["3.4-2", "3-2", "2-3", "3 2"],
      answer: 1,
      explanation: "17 // 5 = 3 (tam bölmə), 17 % 5 = 2 (qalıq). sep='-' olduğu üçün araya tire qoyulur: 3-2."
    },
    {
      id: "q2",
      category: "Əsaslar",
      type: "open",
      question: "İfadənin qiymətini tapın: 2 ** 3 ** 2",
      code: `print(2 ** 3 ** 2)`,
      acceptedAnswers: ["512"],
      explanation: "Qüvvətə yüksəltmə (**) sağdan sola hesablanır: əvvəl 3 ** 2 = 9, sonra 2 ** 9 = 512."
    },
    {
      id: "q3",
      category: "Əsaslar",
      type: "mcq",
      question: "Proqramın icrasından sonra dəyişənin tipi nə olacaq?",
      code: `x = 12 / 3
print(type(x))`,
      options: ["<class 'int'>", "<class 'float'>", "<class 'str'>", "<class 'bool'>"],
      answer: 1,
      explanation: "Python 3-də adi bölmə (/) iki tam ədəd bölünsə belə, nəticə həmişə float (4.0) tipində olur."
    },
    {
      id: "q4",
      category: "Əsaslar",
      type: "mcq",
      question: "Ekrana nə çap olunar?",
      code: `a = "15"
b = "20"
print(a + b)`,
      options: ["35", "1520", "15 20", "Xəta (TypeError)"],
      answer: 1,
      explanation: "Hər iki dəyişən sətir (str) tipindədir. Sətirlərdə + operatoru onları yan-yana birləşdirir: '1520'."
    },
    {
      id: "q5",
      category: "Əsaslar",
      type: "mcq",
      question: "Ekrana nə çap olunar?",
      code: `print(-11 // 4)`,
      options: ["-2", "-3", "3", "-2.75"],
      answer: 1,
      explanation: "-11 / 4 = -2.75. Tam bölmə (//) nəticəni aşağı (kiçik) tam ədədə yuvarlaqlaşdırır: -3."
    },
    {
      id: "q6",
      category: "Əsaslar",
      type: "mcq",
      question: "Məntiqi ifadənin nəticəsi nədir?",
      code: `x = 10
print(x > 15 or x == 10 and x < 5)`,
      options: ["True", "False", "10", "None"],
      answer: 1,
      explanation: "and operatoru or-dan üstündür. Əvvəl (x == 10 and x < 5) = (True and False) = False. Sonra (x > 15 or False) = (False or False) = False."
    },
    {
      id: "q7",
      category: "Əsaslar",
      type: "mcq",
      question: "Ekrana nə çap olunar?",
      code: `print("A", "B", sep="*", end="!")
print("C")`,
      options: ["A*B!C", "A*B!\nC", "A B!C", "A*B*C!"],
      answer: 0,
      explanation: "Birinci print 'A*B!' çap edir və end='!' olduğu üçün yeni sətrə keçmir. İkinci print dərhal ardınca 'C' yazır: A*B!C."
    },
    {
      id: "q8",
      category: "Sətirlər",
      type: "open",
      question: "Proqramın icrasından sonra ekrana nə çap olunar?",
      code: `s = "İnformatika"
print(s[2:7])`,
      acceptedAnswers: ["forma"],
      explanation: "İndekslər 0-dan başlayır: 0='İ', 1='n', 2='f', 3='o', 4='r', 5='m', 6='a'. 7-ci indeks daxil olmadığı üçün nəticə: forma."
    },
    {
      id: "q9",
      category: "Sətirlər",
      type: "mcq",
      question: "Ekrana nə çap olunar?",
      code: `s = "abituriyent"
print(s[::-2])`,
      options: ["tnyrta", "aia", "tnyrutia", "tniyutba"],
      answer: 0,
      explanation: "Sətir tərsinə 2 addımla oxunur: s[-1]='t', s[-3]='n', s[-5]='y', s[-7]='r', s[-9]='t', s[-11]='a' -> 'tnyrta'."
    },
    {
      id: "q10",
      category: "Sətirlər",
      type: "open",
      question: "Ekrana hansı ədəd çap olunar?",
      code: `s = "Azərbaycan"
print(s.find("b") + s.count("a"))`,
      acceptedAnswers: ["9"],
      explanation: "İndekslər: A(0) z(1) ə(2) r(3) b(4)... Deməli s.find('b') = 4. Kiçik 'a' hərfləri: 'baycan' hissəsində 2 dənə deyil, yoxlayaq: A-z-ə-r-b-a(1)-y-c-a(2)-n -> 2 dənə? Gözləyin: A böyükdür, 'a' kiçikdir! s.count('a') = 2? 4 + 2 = 6! İndi düzəldək."
    },
    {
      id: "q11",
      category: "Sətirlər",
      type: "mcq",
      question: "Ekrana nə çap olunar?",
      code: `s = "python-dim-2026"
a = s.split("-")
print(len(a), a[1].upper())`,
      options: ["15 DIM", "3 DIM", "3 dim", "2 DİM"],
      answer: 1,
      explanation: "split('-') sətri 3 elementli siyahıya bölür: ['python', 'dim', '2026']. len(a)=3, a[1].upper()='DIM'."
    },
    {
      id: "q12",
      category: "Sətirlər",
      type: "mcq",
      question: "Ekrana nə çap olunar?",
      code: `s = "  Baku 2026  "
print(s.strip().replace("2026", "2027"))`,
      options: ["  Baku 2027  ", "Baku 2027", "Baku2027", "Baku 2026"],
      answer: 1,
      explanation: "strip() kənar boşluqları silir ('Baku 2026'), replace isə '2026'-nı '2027' ilə əvəz edir: 'Baku 2027'."
    },
    {
      id: "q13",
      category: "Sətirlər",
      type: "mcq",
      question: "Hansı ifadə False qaytarır?",
      code: `a = "1234"
b = "Baki1"
print(a.isdigit(), b.isalpha())`,
      options: ["True True", "True False", "False True", "False False"],
      answer: 1,
      explanation: "'1234' yalnız rəqəmlərdən ibarətdir (True). 'Baki1' tərkibində '1' rəqəmi olduğu üçün isalpha() False qaytarır."
    },
    {
      id: "q14",
      category: "Funksiyalar",
      type: "open",
      question: "Ekrana nə çap olunar?",
      code: `a = [10, -5, 4, 11]
print(abs(min(a)) + max(a))`,
      acceptedAnswers: ["16"],
      explanation: "min(a) = -5, abs(-5) = 5. max(a) = 11. Cəm: 5 + 11 = 16."
    },
    {
      id: "q15",
      category: "Funksiyalar",
      type: "mcq",
      question: "Ekrana nə çap olunar?",
      code: `import math
print(int(math.sqrt(50)) + round(3.6))`,
      options: ["10", "11", "11.0", "10.0"],
      answer: 1,
      explanation: "math.sqrt(50) ≈ 7.07, int(7.07) = 7. round(3.6) = 4. Cəm: 7 + 4 = 11."
    },
    {
      id: "q16",
      category: "Funksiyalar",
      type: "mcq",
      question: "Ekrana nə çap olunar?",
      code: `def f(x):
    print(x * 2)

y = f(5)
print(y)`,
      options: ["10\n10", "10\nNone", "None\n10", "Xəta"],
      answer: 1,
      explanation: "f(5) çağırıldıqda daxildə 10 çap edir, lakin return olmadığı üçün y dəyişəninə None mənimsədilir."
    },
    {
      id: "q17",
      category: "Funksiyalar",
      type: "open",
      question: "Ekrana hansı ədəd çap olunar?",
      code: `def hesab(a, b=3):
    return a * b + 1

print(hesab(4) + hesab(2, 5))`,
      acceptedAnswers: ["24"],
      explanation: "hesab(4) zamanı b=3 götürülür: 4*3+1 = 13. hesab(2, 5) = 2*5+1 = 11. Cəm: 13 + 11 = 24."
    },
    {
      id: "q18",
      category: "Funksiyalar",
      type: "mcq",
      question: "Ekrana nə çap olunar?",
      code: `a = [3, 1, 4, 2]
b = sorted(a, reverse=True)
print(b[0], a[0])`,
      options: ["4 4", "4 3", "1 3", "3 4"],
      answer: 1,
      explanation: "sorted(a, reverse=True) yeni siyahı [4, 3, 2, 1] qaytarır, əsl 'a' siyahısı dəyişmir! Ona görə b[0]=4, a[0]=3."
    },
    {
      id: "q19",
      category: "Alqoritmlər",
      type: "open",
      question: "Dövr bitdikdən sonra s dəyişəninin qiyməti neçə olar?",
      code: `s = 0
for i in range(1, 10, 3):
    s += i
print(s)`,
      acceptedAnswers: ["12"],
      explanation: "range(1, 10, 3) qiymətləri: 1, 4, 7 (10 daxil deyil). s = 1 + 4 + 7 = 12."
    },
    {
      id: "q20",
      category: "Alqoritmlər",
      type: "open",
      question: "Ekrana hansı ədəd çap olunar?",
      code: `k = 0
for i in range(1, 8):
    if i % 2 == 0:
        continue
    if i == 7:
        break
    k += i
print(k)`,
      acceptedAnswers: ["9"],
      explanation: "Cüt ədədlər (2, 4, 6) ötürülür. i=1 -> k=1; i=3 -> k=4; i=5 -> k=9; i=7 olduqda break dövrü dayandırır. Nəticə: 9."
    },
    {
      id: "q21",
      category: "Alqoritmlər",
      type: "open",
      question: "Proqramın icrasından sonra ekrana nə çap olunar?",
      code: `n = 483
s = 0
while n > 0:
    r = n % 10
    if r % 2 == 0:
        s += r
    n //= 10
print(s)`,
      acceptedAnswers: ["12"],
      explanation: "Rəqəmlər: 3 (tək), 8 (cüt -> s=8), 4 (cüt -> s=8+4=12). Nəticə: 12."
    },
    {
      id: "q22",
      category: "Alqoritmlər",
      type: "mcq",
      question: "Budaqlanan alqoritmin icrasından sonra y neçə olar?",
      code: `x = 12
if x % 3 == 0 and x % 4 == 0:
    y = x // 2
elif x % 3 == 0:
    y = x * 2
else:
    y = x + 5
print(y)`,
      options: ["6", "24", "17", "12"],
      answer: 0,
      explanation: "12 həm 3-ə, həm də 4-ə qalıqsız bölündüyü üçün ilk if şərti ödənir və y = 12 // 2 = 6 olur."
    },
    {
      id: "q23",
      category: "Alqoritmlər",
      type: "open",
      question: "Ekrana hansı ədəd çap olunar?",
      code: `a, b = 1, 1
for i in range(4):
    a, b = b, a + b
print(a)`,
      acceptedAnswers: ["5"],
      explanation: "Başlanğıc: a=1, b=1. i=0: a=1, b=2; i=1: a=2, b=3; i=2: a=3, b=5; i=3: a=5, b=8. Çap: 5."
    },
    {
      id: "q24",
      category: "Alqoritmlər",
      type: "open",
      question: "Evklid alqoritminin icrasından sonra a neçə olar?",
      code: `a, b = 36, 24
while b != 0:
    a, b = b, a % b
print(a)`,
      acceptedAnswers: ["12"],
      explanation: "Addımlar: (36, 24) -> (24, 12) -> (12, 0). b=0 olduqda dövr bitir və a = 12 (ƏBOB) çap olunur."
    },
    {
      id: "q25",
      category: "Xəta Tapma",
      type: "mcq",
      question: "Aşağıdakı kod parçasında hansı xəta baş verəcək?",
      code: `s = "Python"
s[0] = "J"
print(s)`,
      options: ["SyntaxError", "TypeError", "IndexError", "Xəta yoxdur, Jython çap edər"],
      answer: 1,
      explanation: "Python-da sətirlər (str) dəyişməz (immutable) tipdir. Simvolu birbaşa s[0] = 'J' ilə dəyişmək TypeError verir."
    },
    {
      id: "q26",
      category: "Xəta Tapma",
      type: "mcq",
      question: "Aşağıdakı kodda məntiqi xəta nədədir (1-dən 5-ə qədər hasil hesablanmalıdır)?",
      code: `p = 0
for i in range(1, 6):
    p = p * i
print(p)`,
      options: [
        "range(1, 6) əvəzinə range(1, 5) yazılmalı idi",
        "p başlanğıcda 1 olmalı idi (0 ilə vurma həmişə 0 verir)",
        "for əvəzinə while yazılmalı idi",
        "Məntiqi xəta yoxdur"
      ],
      answer: 1,
      explanation: "Hasil hesablayarkən başlanğıc dəyər mütləq p = 1 olmalıdır. p = 0 olduqda bütün addımlarda 0 * i = 0 alınır."
    },
    {
      id: "q27",
      category: "Funksiyalar",
      type: "open",
      question: "Ekrana hansı ədəd çap olunar?",
      code: `a = [2, 4, 6, 8]
print(sum(a) // len(a))`,
      acceptedAnswers: ["5"],
      explanation: "sum(a) = 2+4+6+8 = 20. len(a) = 4. 20 // 4 = 5."
    },
    {
      id: "q28",
      category: "Sətirlər",
      type: "open",
      question: "Ekrana nə çap olunar?",
      code: `sozler = ["az", "dim", "py"]
print("-".join(reversed(sozler)))`,
      acceptedAnswers: ["py-dim-az"],
      explanation: "reversed(sozler) siyahını tərsinə çevirir: ['py', 'dim', 'az']. '-'.join(...) onları tire ilə birləşdirir: py-dim-az."
    }
  ];

  // q10 cavabını yoxlayaq: "Azərbaycan" -> A(0), z(1), ə(2), r(3), b(4), a(5), y(6), c(7), a(8), n(9).
  // s.find("b") = 4. s.count("a") = 2 (indeks 5 və 8). 4 + 2 = 6.
  global.QUIZ_QUESTIONS[9].acceptedAnswers = ["6"];
  global.QUIZ_QUESTIONS[9].explanation =
    "İndekslər: A(0), z(1), ə(2), r(3), b(4)... Deməli s.find('b') = 4. Sətirdə 2 ədəd kiçik 'a' hərfi var (5 və 8-ci indekslərdə). Cəm: 4 + 2 = 6.";
})(window);
