/* ==========================================================================
   PyDİM — Modul 4: Klassik DİM Alqoritmik Məsələləri (İzlənmə Cədvəlləri ilə)
   ========================================================================== */

(function (global) {
  global.CLASSIC_ALGORITHMS = [
    {
      id: "alg-quadratic",
      title: "1. Kvadrat Tənliyin Diskriminantı və Kökləri",
      subtitle: "ax² + bx + c = 0 tənliyinin həqiqi köklərinin araşdırılması (D = b² - 4ac)",
      explanation: `
        <p>Kvadrat tənliyin (<code>a ≠ 0</code>) həlli diskriminantın işarəsindən asılıdır:</p>
        <ul>
          <li><code>D &gt; 0</code> — İki müxtəlif həqiqi kök: <code>x₁ = (-b + √D) / (2a)</code>, <code>x₂ = (-b - √D) / (2a)</code></li>
          <li><code>D == 0</code> — İki bərabər kök (bir həll): <code>x = -b / (2a)</code></li>
          <li><code>D &lt; 0</code> — Həqiqi kökü yoxdur.</li>
        </ul>
      `,
      traceHeaders: ["a", "b", "c", "D = b² - 4ac", "Şərt", "Nəticə"],
      traceRows: [
        ["1", "-5", "6", "(-5)² - 4·1·6 = 1", "D > 0", "x₁ = 3.0, x₂ = 2.0"],
        ["1", "-4", "4", "(-4)² - 4·1·4 = 0", "D == 0", "x = 2.0"],
        ["2", "1", "3", "1² - 4·2·3 = -23", "D < 0", "Həqiqi kökü yoxdur"]
      ],
      stdin: "1\n-5\n6",
      code: `import math

a = float(input("a = "))
b = float(input("b = "))
c = float(input("c = "))

if a == 0:
    print("Bu kvadrat tənlik deyil!")
else:
    D = b ** 2 - 4 * a * c
    print("Diskriminant D =", D)
    if D > 0:
        x1 = (-b + math.sqrt(D)) / (2 * a)
        x2 = (-b - math.sqrt(D)) / (2 * a)
        print("İki kök var: x1 =", x1, "x2 =", x2)
    elif D == 0:
        x = -b / (2 * a)
        print("Bir kök var: x =", x)
    else:
        print("Həqiqi kökü yoxdur.")`
    },
    {
      id: "alg-factorial",
      title: "2. Faktorialın Hesablanması (for və while)",
      subtitle: "n! = 1 · 2 · 3 · ... · n (0! = 1)",
      explanation: `
        <p>Faktorial hasil şablonu ilə hesablanır. Başlanğıc olaraq <code>f = 1</code> götürülür (0 götürülsəydi hasil həmişə 0 olardı).</p>
      `,
      traceHeaders: ["Addım", "i (for)", "f = f * i", "while n", "f_while"],
      traceRows: [
        ["Başlanğıc", "-", "1", "5", "1"],
        ["1", "1", "1", "4", "5"],
        ["2", "2", "2", "3", "20"],
        ["3", "3", "6", "2", "60"],
        ["4", "4", "24", "1", "120"],
        ["5", "5", "120", "0 (bitdi)", "120"]
      ],
      stdin: "5",
      code: `n = int(input("n ədədini daxil edin: "))

# 1. for dövrü ilə
f_for = 1
for i in range(1, n + 1):
    f_for *= i
print(f"{n}! (for ilə) =", f_for)

# 2. while dövrü ilə
f_while = 1
k = n
while k > 1:
    f_while *= k
    k -= 1
print(f"{n}! (while ilə) =", f_while)`
    },
    {
      id: "alg-digits-mean",
      title: "3. Ədədi/Həndəsi Orta, Rəqəmlərin Cəmi və Hasili",
      subtitle: "Ədədi rəqəmlərə ayırma (% 10 və // 10) və orta qiymətlər",
      explanation: `
        <p>Natural ədədin son rəqəmini almaq üçün <code>n % 10</code>, son rəqəmi silmək üçün isə <code>n // 10</code> əməliyyatından istifadə olunur. Bu proses <code>n &gt; 0</code> olduğu müddətcə davam edir.</p>
      `,
      traceHeaders: ["Addım", "n (əvvəl)", "r = n % 10", "cem += r", "hasil *= r", "say += 1", "n = n // 10"],
      traceRows: [
        ["Başlanğıc", "245", "-", "0", "1", "0", "-"],
        ["1", "245", "5", "5", "5", "1", "24"],
        ["2", "24", "4", "9", "20", "2", "2"],
        ["3", "2", "2", "11", "40", "3", "0 (bitdi)"]
      ],
      stdin: "245",
      code: `n = int(input("Natural ədəd daxil edin: "))
temp = n
cem = 0
hasil = 1
say = 0

while temp > 0:
    r = temp % 10
    cem += r
    hasil *= r
    say += 1
    temp //= 10

ededi_orta = cem / say
hendesi_orta = hasil ** (1 / say)

print("Rəqəmlərin cəmi:", cem)
print("Rəqəmlərin hasili:", hasil)
print("Rəqəmlərin ədədi ortası:", round(ededi_orta, 2))
print("Rəqəmlərin həndəsi ortası:", round(hendesi_orta, 2))`
    },
    {
      id: "alg-fibonacci",
      title: "4. Fibonaççi Ardıcıllığı",
      subtitle: "Hər hədd özündən əvvəlki iki həddin cəminə bərabərdir: 1, 1, 2, 3, 5, 8, 13...",
      explanation: `
        <p>Başlanğıc olaraq <code>a = 1</code>, <code>b = 1</code> götürülür və hər addımda paralel mənimsətmə (<code>a, b = b, a + b</code>) ilə irəlilənir.</p>
      `,
      traceHeaders: ["Addım", "Çap olunan (a)", "Yeni a (= b)", "Yeni b (= a + b)"],
      traceRows: [
        ["1", "1", "1", "2"],
        ["2", "1", "2", "3"],
        ["3", "2", "3", "5"],
        ["4", "3", "5", "8"],
        ["5", "5", "8", "13"]
      ],
      stdin: "8",
      code: `n = int(input("Neçə Fibonaççi həddi çap olunsun? "))
a, b = 1, 1
for i in range(n):
    print(a, end=" ")
    a, b = b, a + b`
    },
    {
      id: "alg-armstrong-prime",
      title: "5. Armstronq Ədədləri və Sadə/Mürəkkəb Ədəd",
      subtitle: "Rəqəmlərinin n-ci dərəcədən qüvvətləri cəmi özünə bərabər olan ədədlər və bölən yoxlanışı",
      explanation: `
        <p><strong>Armstronq ədədi:</strong> Rəqəmlərinin sayı <code>k</code> olmaqla, hər rəqəmin <code>k</code>-cı dərəcədən qüvvətlərinin cəmi ədədin özünə bərabərdir (Məs: <code>153 = 1³ + 5³ + 3³</code>).</p>
        <p><strong>Sadə ədəd:</strong> Yalnız <code>1</code>-ə və özünə bölünən 1-dən böyük natural ədəddir (<code>2</code>-dən <code>√n</code>-ə qədər böləni yoxdursa sadədir).</p>
      `,
      traceHeaders: ["Ədəd (n)", "k = len(str(n))", "Qüvvətlər cəmi", "Armstronq?", "Sadə?"],
      traceRows: [
        ["153", "3", "1³ + 5³ + 3³ = 153", "Bəli (True)", "Xeyr (153 = 3·51)"],
        ["370", "3", "3³ + 7³ + 0³ = 370", "Bəli (True)", "Xeyr (cüt)"],
        ["29", "2", "2² + 9² = 85", "Xeyr (False)", "Bəli (Sadə)"]
      ],
      stdin: "153",
      code: `import math

n = int(input("Ədədi daxil edin: "))

# Armstronq yoxlanışı
s = str(n)
k = len(s)
cem = 0
for ch in s:
    cem += int(ch) ** k

if cem == n:
    print(n, "Armstronq ədədidir.")
else:
    print(n, "Armstronq ədədi deyil.")

# Sadə / Mürəkkəb yoxlanışı
if n < 2:
    print(n, "nə sadə, nə mürəkkəbdir.")
else:
    sade = True
    for i in range(2, int(math.sqrt(n)) + 1):
        if n % i == 0:
            sade = False
            break
    print(n, "Sadə ədəddir." if sade else "Mürəkkəb ədəddir.")`
    },
    {
      id: "alg-gcd-lcm",
      title: "6. ƏBOB və ƏKOB (Evklid Alqoritmi)",
      subtitle: "Ən Böyük Ortaq Bölən (ƏBOB) və Ən Kiçik Ortaq Bölünən (ƏKOB)",
      explanation: `
        <p>Evklid alqoritminə görə <code>b != 0</code> olduğu müddətcə <code>a, b = b, a % b</code> əvəzləməsi aparılır. Dövr bitdikdə <code>a</code> qiyməti <strong>ƏBOB(a, b)</strong> olur. <strong>ƏKOB(a, b) = (a · b) // ƏBOB(a, b)</strong> düsturu ilə tapılır.</p>
      `,
      traceHeaders: ["Addım", "a", "b", "a % b"],
      traceRows: [
        ["Başlanğıc", "48", "18", "12"],
        ["1", "18", "12", "6"],
        ["2", "12", "6", "0"],
        ["3 (Son)", "6 (ƏBOB)", "0", "-"]
      ],
      stdin: "48\n18",
      code: `a = int(input("Birinci ədəd: "))
b = int(input("İkinci ədəd: "))

x, y = a, b
while y != 0:
    x, y = y, x % y

ebob = x
ekob = (a * b) // ebob

print(f"ƏBOB({a}, {b}) =", ebob)
print(f"ƏKOB({a}, {b}) =", ekob)`
    }
  ];
})(window);
