/* ==========================================================================
   PyDİM — Kurikulum Məzmunu (Modul 1, Modul 2, Modul 3)
   ========================================================================== */

(function (global) {
  global.CURRICULUM_LESSONS = [
    // ========================================================================
    // MODUL 1
    // ========================================================================
    {
      id: "m1-l1",
      moduleId: "modul-1",
      moduleTitle: "Modul 1: Python Əsasları",
      title: "1.1 Dəyişənlər və Məlumat Tipləri",
      lead: "Dəyişənlərin adlandırılması qaydaları və əsas məlumat tipləri: int, float, str, bool, list.",
      sections: [
        {
          heading: "Dəyişən nədir və necə adlandırılır?",
          html: `
            <p><strong>Dəyişən (variable)</strong> — kompüterin yaddaşında müəyyən məlumatı saxlamaq üçün ayrılmış adlandırılmış sahədir. Python-da dəyişənin tipini əvvəlcədən elan etməyə ehtiyac yoxdur; mənimsətmə (<code>=</code>) zamanı tip avtomatik müəyyən olunur.</p>
            <ul>
              <li>Ad yalnız latın hərfləri (<code>a-z</code>, <code>A-Z</code>), rəqəmlər (<code>0-9</code>) və alt xətdən (<code>_</code>) ibarət ola bilər.</li>
              <li>Rəqəmlə başlaya bilməz (məsələn, <code>1ci_yer</code> səhvdir, <code>yer_1</code> doğrudur).</li>
              <li>Böyük və kiçik hərflər fərqlənir (<code>Bal</code> və <code>bal</code> fərqli dəyişənlərdir).</li>
              <li>Açar sözlərdən (<code>if</code>, <code>for</code>, <code>while</code>, <code>def</code>, <code>True</code> və s.) dəyişən adı kimi istifadə etmək olmaz.</li>
            </ul>
          `,
          example: {
            title: "Dəyişənlərə qiymət mənimsədilməsi",
            code: `ad = "Aysel"
yas = 17
bal = 645.5
qebul_oldu = True
fenler = ["İnformatika", "Riyaziyyat", "Fizika"]

print(ad, type(ad))
print(yas, type(yas))
print(bal, type(bal))
print(qebul_oldu, type(qebul_oldu))
print(fenler, type(fenler))`
          }
        },
        {
          heading: "Əsas Məlumat Tipləri (DİM Proqramı)",
          html: `
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Tip</th>
                    <th>İzahı</th>
                    <th>Nümunə</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code>int</code></td>
                    <td>Tam ədədlər (müsbət, mənfi və 0)</td>
                    <td><code>x = -42</code>, <code>n = 2026</code></td>
                  </tr>
                  <tr>
                    <td><code>float</code></td>
                    <td>Həqiqi (onluq kəsr) ədədlər. Nöqtə ilə yazılır!</td>
                    <td><code>pi = 3.14</code>, <code>k = 5.0</code></td>
                  </tr>
                  <tr>
                    <td><code>str</code></td>
                    <td>Sətirlər (mətn). Tək <code>'...'</code> və ya cüt <code>"..."</code> dırnaqda yazılır.</td>
                    <td><code>s = "Bakı"</code>, <code>kod = "101"</code></td>
                  </tr>
                  <tr>
                    <td><code>bool</code></td>
                    <td>Məntiqi tip. Yalnız iki qiymət alır: <code>True</code> və <code>False</code>.</td>
                    <td><code>aktiv = True</code></td>
                  </tr>
                  <tr>
                    <td><code>list</code></td>
                    <td>Siyahı — kvadrat mötərizədə <code>[...]</code> saxlanılan dəyişə bilən ardıcıllıq.</td>
                    <td><code>a = [10, 20, "test"]</code></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="callout warning">
              <strong>DİM Qeydi:</strong> İki tam ədədi adi bölmə (<code>/</code>) ilə böldükdə nəticə həmişə <code>float</code> tipində olur! Məsələn, <code>8 / 2</code> ifadəsinin nəticəsi <code>4</code> deyil, <code>4.0</code> (<code>float</code>) olur.
            </div>
          `,
          example: {
            title: "Tiplərin çevrilməsi və bölmə fərqi",
            code: `a = 8
b = 2
print("Adi bölmə (8 / 2):", a / b, type(a / b))
print("Tam bölmə (8 // 2):", a // b, type(a // b))

# Siyahı elementinə müraciət və dəyişdirmə
siyahi = [12, 25, 38]
siyahi[1] = 99
print("Yenilənmiş siyahı:", siyahi)`
          }
        }
      ]
    },
    {
      id: "m1-l2",
      moduleId: "modul-1",
      moduleTitle: "Modul 1: Python Əsasları",
      title: "1.2 Operatorlar, input() və print()",
      lead: "Hesab (//, %, **), məntiqi (and, or, not) operatorlar və sep, end parametrləri.",
      sections: [
        {
          heading: "Hesab Operatorları və Prioritet (Əməl Sırası)",
          html: `
            <p>DİM imtahanlarında ən çox yoxlanılan hissə tam bölmə (<code>//</code>), qalıq tapma (<code>%</code>) və qüvvətə yüksəltmə (<code>**</code>) əməlləridir:</p>
            <ul>
              <li><code>**</code> — Qüvvətə yüksəltmə (sağdan sola hesablanır! Məs: <code>2 ** 3 ** 2 = 2 ** 9 = 512</code>).</li>
              <li><code>//</code> — Tam hissənin tapılması (nəticə həmişə kiçik tam ədədə yuvarlaqlaşdırılır: <code>-7 // 2 == -4</code>).</li>
              <li><code>%</code> — Bölmədən alınan qalıq (<code>17 % 5 == 2</code>).</li>
            </ul>
            <p>Əməl sırası: <code>()</code> → <code>**</code> → <code>*</code>, <code>/</code>, <code>//</code>, <code>%</code> → <code>+</code>, <code>-</code>.</p>
          `,
          example: {
            title: "Hesab operatorları üzrə nümunə",
            code: `print("17 // 5 =", 17 // 5)
print("17 % 5 =", 17 % 5)
print("2 ** 3 ** 2 =", 2 ** 3 ** 2)
print("-7 // 2 =", -7 // 2)
print("3 + 4 * 2 ** 2 =", 3 + 4 * 2 ** 2)`
          }
        },
        {
          heading: "Məntiqi Operatorlar: and, or, not",
          html: `
            <p>Məntiqi ifadələr şərtlərin yoxlanılmasında istifadə olunur:</p>
            <ul>
              <li><code>and</code> (VƏ) — Hər iki tərəf <code>True</code> olduqda <code>True</code> qaytarır.</li>
              <li><code>or</code> (VƏ YA) — Ən azı bir tərəf <code>True</code> olduqda <code>True</code> qaytarır.</li>
              <li><code>not</code> (DEYİL) — Məntiqi qiyməti əksinə çevirir.</li>
            </ul>
            <p><strong>Prioritet:</strong> <code>not</code> → <code>and</code> → <code>or</code>.</p>
          `,
          example: {
            title: "Məntiqi ifadələrin hesablanması",
            code: `x = 15
print(x > 10 and x < 20)
print(x < 10 or x % 5 == 0)
print(not (x == 15))
print(True or False and False)  # and üstündür: True or False -> True`
          }
        },
        {
          heading: "input() və print() (sep, end) Formatlanması",
          html: `
            <p><code>input()</code> funksiyası klaviaturadan daxil edilən məlumatı <strong>həmişə sətir (<code>str</code>)</strong> kimi oxuyur. Riyazi əməl aparmaq üçün onu <code>int()</code> və ya <code>float()</code> ilə çevirmək lazımdır.</p>
            <p><code>print()</code> funksiyasında:</p>
            <ul>
              <li><code>sep</code> (separator) — vergüllə ayrılmış elementlər arasına qoyulan simvol (standart: boşluq <code>" "</code>).</li>
              <li><code>end</code> — çapın sonunda qoyulan simvol (standart: yeni sətir <code>"\\n"</code>).</li>
            </ul>
          `,
          example: {
            title: "input() və print(sep, end) istifadəsi",
            stdin: "2026\n11",
            code: `il = int(input("İli daxil edin: "))
sinif = input("Sinif: ")

print("Azərbaycan", "Bakı", il, sep=" - ", end=" | ")
print("Sinif:", sinif)`
          }
        }
      ]
    },

    // ========================================================================
    // MODUL 2
    // ========================================================================
    {
      id: "m2-l1",
      moduleId: "modul-2",
      moduleTitle: "Modul 2: Funksiyalar və Metodlar",
      title: "2.1 Ədədlərlə İşləyən Funksiyalar",
      lead: "abs(), round(), pow(), max(), min(), sum(), int(), float() və math.sqrt() funksiyaları.",
      sections: [
        {
          heading: "Daxili Ədədi Funksiyalar",
          html: `
            <p>Python-da ədədlər üzərində əməliyyatlar aparmaq üçün aşağıdakı standart funksiyalardan istifadə olunur:</p>
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr><th>Funksiya</th><th>Təsviri</th><th>Nümunə</th></tr>
                </thead>
                <tbody>
                  <tr><td><code>abs(x)</code></td><td>Ədədin modulunu (mütləq qiymətini) qaytarır</td><td><code>abs(-12) → 12</code></td></tr>
                  <tr><td><code>round(x, n)</code></td><td>Ədədi <code>n</code> onluq rəqəmə qədər yuvarlaqlaşdırır</td><td><code>round(3.146, 2) → 3.15</code></td></tr>
                  <tr><td><code>pow(a, b)</code></td><td><code>a</code>-nı <code>b</code> dərəcəyə yüksəldir (<code>a ** b</code>)</td><td><code>pow(2, 5) → 32</code></td></tr>
                  <tr><td><code>max(...)</code></td><td>Ən böyük elementi tapır</td><td><code>max(4, 9, 2) → 9</code></td></tr>
                  <tr><td><code>min(...)</code></td><td>Ən kiçik elementi tapır</td><td><code>min([4, 9, 2]) → 2</code></td></tr>
                  <tr><td><code>sum(s)</code></td><td>Siyahı və ya ardıcıllığın elementləri cəmini tapır</td><td><code>sum([1, 2, 3]) → 6</code></td></tr>
                  <tr><td><code>int(x)</code></td><td>Tam ədədə çevirir (kəsr hissəni atır!)</td><td><code>int(5.9) → 5</code></td></tr>
                  <tr><td><code>float(x)</code></td><td>Həqiqi ədədə çevirir</td><td><code>float("7") → 7.0</code></td></tr>
                  <tr><td><code>math.sqrt(x)</code></td><td>Kvadrat kök alır (<code>import math</code> tələb edir, nəticə <code>float</code>)</td><td><code>math.sqrt(25) → 5.0</code></td></tr>
                </tbody>
              </table>
            </div>
            <div class="callout">
              <strong>Diqqət:</strong> <code>round(2.5)</code> və <code>round(3.5)</code> kimi .5 ilə bitən ədədlərdə Python 3 ən yaxın <strong>cüt</strong> ədədə yuvarlaqlaşdırır (<code>round(2.5) == 2</code>, <code>round(3.5) == 4</code>).
            </div>
          `,
          example: {
            title: "Ədədi funksiyaların tətbiqi",
            code: `import math

ededler = [12, -5, 8, 25]
print("Modul:", abs(-18))
print("Yuvarlaq:", round(7.456, 2))
print("Qüvvət:", pow(3, 4))
print("Ən böyük:", max(ededler), "Ən kiçik:", min(ededler))
print("Cəm:", sum(ededler))
print("Tam hissə:", int(9.99), "Həqiqi:", float("12.5"))
print("Kvadrat kök:", math.sqrt(81))`
          }
        }
      ]
    },
    {
      id: "m2-l2",
      moduleId: "modul-2",
      moduleTitle: "Modul 2: Funksiyalar və Metodlar",
      title: "2.2 Sətirlərlə İşləyən Funksiyalar və Metodlar",
      lead: "İndeksləmə, kəsmə (slicing) və sətir metodları: .upper(), .split(), .join(), .replace() və s.",
      sections: [
        {
          heading: "İndeksləmə və Kəsmə (Indexing & Slicing)",
          html: `
            <p>Sətirdəki hər simvolun indeksi soldan sağa <code>0</code>-dan, sağdan sola isə <code>-1</code>-dən başlayır. Kəsmə (slicing) sintaksisi: <code>s[start:stop:step]</code> (burada <code>stop</code> daxil deyil!).</p>
            <ul>
              <li><code>s[0]</code> — ilk simvol, <code>s[-1]</code> — sonuncu simvol.</li>
              <li><code>s[1:4]</code> — 1, 2, 3-cü indekslər.</li>
              <li><code>s[::-1]</code> — sətri tərsinə çevirir (DİM-də çox düşür!).</li>
            </ul>
          `,
          example: {
            title: "Sətirlərdə indeksləmə və kəsmə",
            code: `s = "İnformatika"
print("İlk:", s[0], "Son:", s[-1])
print("s[2:6]:", s[2:6])
print("Addım 2 ilə:", s[::2])
print("Tərsinə:", s[::-1])`
          }
        },
        {
          heading: "Əsas Sətir Metodları (DİM İmtahan Siyahısı)",
          html: `
            <p>Sətirlər dəyişməz (<em>immutable</em>) olduğundan metodlar əsl sətri dəyişmir, <strong>yeni</strong> sətir və ya nəticə qaytarır:</p>
            <ul>
              <li><code>.upper()</code> / <code>.lower()</code> — Bütün hərfləri böyüdür / kiçildir.</li>
              <li><code>.capitalize()</code> / <code>.title()</code> — Yalnız ilk hərfi / hər sözün ilk hərfini böyüdür.</li>
              <li><code>.count(alt)</code> — Alt sətrin neçə dəfə təkrarlandığını sayır.</li>
              <li><code>.find(alt)</code> — Alt sətrin ilk rast gəlinən indeksini qaytarır (tapılmasa <code>-1</code>).</li>
              <li><code>.replace(kohne, yeni)</code> — Əvəzetmə aparır.</li>
              <li><code>.split(ayirici)</code> — Sətri hissələrə bölüb <strong>siyahı (<code>list</code>)</strong> qaytarır.</li>
              <li><code>ayirici.join(siyahi)</code> — Siyahıdakı sətirləri birləşdirib tək sətir yaradır.</li>
              <li><code>.strip()</code> — Sətrin əvvəlindəki və sonundakı boşluqları silir.</li>
              <li><code>.isdigit()</code> / <code>.isalpha()</code> — Yalnız rəqəmlərdən / yalnız hərflərdən ibarət olub-olmadığını yoxlayır (<code>True</code>/<code>False</code>).</li>
            </ul>
          `,
          example: {
            title: "Bütün əsas sətir metodları bir yerdə",
            code: `metn = "  python proqramlaşdırma dili  "
temiz = metn.strip()
print("title:", temiz.title())
print("upper:", temiz.upper())
print("count('a'):", temiz.count("a"))
print("find('dili'):", temiz.find("dili"))
print("replace:", temiz.replace("python", "Python 3"))

sozler = temiz.split(" ")
print("split:", sozler)
print("join:", "-".join(sozler))

print("'2026'.isdigit():", "2026".isdigit())
print("'Baki'.isalpha():", "Baki".isalpha())`
          }
        }
      ]
    },
    {
      id: "m2-l3",
      moduleId: "modul-2",
      moduleTitle: "Modul 2: Funksiyalar və Metodlar",
      title: "2.3 Ümumi Funksiyalar və Operatorlar",
      lead: "Həm sətir, həm də siyahı/ədədlərlə işləyən len(), type(), str(), sorted(), reversed(), in, +, *.",
      sections: [
        {
          heading: "Polimorf (Ümumi) Funksiyalar",
          html: `
            <p>Bu funksiyalar və operatorlar həm sətirlər (<code>str</code>), həm də siyahılar (<code>list</code>) üzərində eyni məntiqlə işləyir:</p>
            <ul>
              <li><code>len(x)</code> — Sətrin simvol sayını və ya siyahının element sayını qaytarır.</li>
              <li><code>type(x)</code> — Obyektin tipini göstərir.</li>
              <li><code>str(x)</code> — İstənilən tipi (ədədi, siyahını) sətrə çevirir.</li>
              <li><code>sorted(x)</code> — Elementləri artan sıra ilə düzüb <strong>yeni siyahı</strong> qaytarır (<code>reverse=True</code> ilə azalan).</li>
              <li><code>reversed(x)</code> — Ardıcıllığı tərsinə çevirən iterator qaytarır (<code>list(reversed(x))</code> və ya <code>"".join(reversed(s))</code>).</li>
              <li><code>in</code> / <code>not in</code> — Elementin və ya alt sətrin mövcudluğunu yoxlayır (<code>True</code>/<code>False</code>).</li>
              <li><code>+</code> (birləşdirmə / konkatenasiya) və <code>*</code> (təkrarlama).</li>
            </ul>
          `,
          example: {
            title: "Sətir və siyahılarda ümumi funksiyalar",
            code: `s = "abituriyent"
a = [40, 10, 30, 20]

print("Uzunluq (sətir, siyahı):", len(s), len(a))
print("sorted(a):", sorted(a))
print("sorted(s):", sorted("baki"))
print("reversed(a):", list(reversed(a)))
print("'tur' in s:", "tur" in s, "| 50 not in a:", 50 not in a)
print("Birləşdirmə (+):", "Py" + "thon", [1, 2] + [3, 4])
print("Təkrarlama (*):", "Az" * 3, [0] * 4)`
          }
        }
      ]
    },
    {
      id: "m2-l4",
      moduleId: "modul-2",
      moduleTitle: "Modul 2: Funksiyalar və Metodlar",
      title: "2.4 İstifadəçi Funksiyaları (def)",
      lead: "Funksiya təyini, parametrlər, arqumentlər, return vs print(), lokal və qlobal dəyişənlər.",
      sections: [
        {
          heading: "def açar sözü, return və print() fərqi",
          html: `
            <p>Proqramda təkrarlanan əməliyyatları ayrı blokda toplamaq üçün <code>def</code> ilə öz funksiyamızı yaradırıq:</p>
            <ul>
              <li><strong>Parametr:</strong> Funksiya təyinində mötərizə içində yazılan dəyişən (<code>def cem(a, b):</code>).</li>
              <li><strong>Arqument:</strong> Funksiya çağırılarkən ötürülən real qiymət (<code>cem(5, 7)</code>).</li>
              <li><code>return</code> — Funksiyanın hesabladığı nəticəni çağırıldığı yerə <strong>geri qaytarır</strong> və funksiyanı dərhal bitirir.</li>
              <li><code>print()</code> — Yalnız ekrana çap edir, geri qiymət qaytarmır (nəticəsi <code>None</code> olur!).</li>
            </ul>
            <div class="callout warning">
              <strong>DİM Tələsi:</strong> Əgər funksiyada <code>return</code> yoxdursa, <code>x = f(5)</code> yazdıqda <code>x</code> dəyişəni <code>None</code> qiymətini alır!
            </div>
          `,
          example: {
            title: "return və print() fərqi + lokal/qlobal dəyişən",
            code: `qlobal_x = 100

def kvadrat_return(n):
    lokal_y = n * n
    return lokal_y

def kvadrat_print(n):
    print("Print daxilindən:", n * n)

a = kvadrat_return(6)
b = kvadrat_print(6)
print("a =", a, "| b =", b)
print("Qlobal dəyişən:", qlobal_x)`
          }
        }
      ]
    },

    // ========================================================================
    // MODUL 3
    // ========================================================================
    {
      id: "m3-l1",
      moduleId: "modul-3",
      moduleTitle: "Modul 3: Alqoritm Növləri",
      title: "3.1 Xətti Alqoritmlər",
      lead: "Addımların yazıldığı ardıcıllıqla bir dəfə icra olunduğu xətti alqoritmlər.",
      sections: [
        {
          heading: "Xətti Alqoritm Nədir?",
          html: `
            <p><strong>Xətti alqoritm</strong> — heç bir şərt və ya təkrarlanma olmadan, bütün əmrlərin yuxarıdan aşağıya doğru ardıcıl şəkildə bir dəfə yerinə yetirildiyi alqoritm növüdür.</p>
            <div class="flowchart-grid">
              <div class="flow-box">
                <div class="flow-node">Başlanğıc</div>
                <div class="flow-arrow">↓</div>
                <div class="flow-node">Daxiletmə: a, b</div>
                <div class="flow-arrow">↓</div>
                <div class="flow-node">P = 2 * (a + b), S = a * b</div>
                <div class="flow-arrow">↓</div>
                <div class="flow-node">Çap: P, S → Son</div>
              </div>
            </div>
          `,
          example: {
            title: "Düzbucaqlının perimetri, sahəsi və saniyə çevirmə",
            stdin: "8\n5\n3725",
            code: `a = float(input("Eni: "))
b = float(input("Uzunluğu: "))
P = 2 * (a + b)
S = a * b
print("Perimetr:", P, "Sahə:", S)

# Saniyəni saat, dəqiqə, saniyəyə çevirmək
toplam_san = int(input("Saniyə: "))
saat = toplam_san // 3600
qaliq = toplam_san % 3600
deq = qaliq // 60
san = qaliq % 60
print(saat, "saat", deq, "dəqiqə", san, "saniyə")`
          }
        }
      ]
    },
    {
      id: "m3-l2",
      moduleId: "modul-3",
      moduleTitle: "Modul 3: Alqoritm Növləri",
      title: "3.2 Budaqlanan Alqoritmlər (if / elif / else)",
      lead: "Şərtin doğruluğundan asılı olaraq icra yolunu seçən budaqlanan alqoritmlər.",
      sections: [
        {
          heading: "Tam, Natamam və Çoxbudaqlı Şərt Blokları",
          html: `
            <p>Budaqlanan alqoritmdə məntiqi şərt (romb bloku) yoxlanılır: şərt doğru (<code>True</code>) olarsa bir qol, yalan (<code>False</code>) olarsa digər qol icra edilir.</p>
            <div class="flowchart-grid">
              <div class="flow-box">
                <strong>Natamam budaqlanma (if)</strong><br/>
                <div class="flow-node diamond">Şərt?</div>
                <div class="flow-arrow">Hə → Əməliyyat</div>
                <div class="flow-arrow">Yox → Keç</div>
              </div>
              <div class="flow-box">
                <strong>Tam budaqlanma (if-else)</strong><br/>
                <div class="flow-node diamond">Şərt?</div>
                <div class="flow-arrow">Hə → Blok 1 | Yox → Blok 2</div>
              </div>
            </div>
          `,
          example: {
            title: "İmtahan balına görə qiymətləndirmə (if-elif-else)",
            stdin: "620",
            code: `bal = int(input("DİM balınızı daxil edin (0-700): "))

if bal < 0 or bal > 700:
    print("Yanlış bal daxil edilib!")
elif bal >= 600:
    print("Əla nəticə! Yüksək təqaüd şansı.")
elif bal >= 400:
    print("Yaxşı nəticə!")
elif bal >= 200:
    print("Kafi nəticə.")
else:
    print("Keçid balı toplanmadı.")`
          }
        }
      ]
    },
    {
      id: "m3-l3",
      moduleId: "modul-3",
      moduleTitle: "Modul 3: Alqoritm Növləri",
      title: "3.3 Dövri Alqoritmlər (for, while, break, continue)",
      lead: "Təkrarlanan proseslər, range() funksiyası, cəm/hasil (s=0, p=1) və sayğac (k=0) şablonları.",
      sections: [
        {
          heading: "for (Sayğaclı Dövr) və while (Şərtli Dövr)",
          html: `
            <ul>
              <li><code>range(start, stop, step)</code> — <code>stop</code> qiyməti daxil deyil! Məsələn, <code>range(1, 6)</code> → <code>1, 2, 3, 4, 5</code>.</li>
              <li><code>break</code> — Dövrü vaxtından əvvəl tamamilə dayandırır.</li>
              <li><code>continue</code> — Cari addımı ötürüb dövrün növbəti addımına keçir.</li>
              <li><strong>DİM Şablonları:</strong> Cəm üçün başlanğıc <code>s = 0</code>, hasil üçün <code>p = 1</code>, sayğac üçün <code>k = 0</code> götürülür.</li>
            </ul>
          `,
          example: {
            title: "Cəm, hasil, sayğac və break/continue nümunəsi",
            code: `# 1-dən 10-a qədər cüt ədədlərin cəmi və sayı
s = 0
k = 0
for i in range(1, 11):
    if i % 2 != 0:
        continue  # Tək ədədləri ötür
    s += i
    k += 1

print("Cütlərin cəmi:", s, "| Sayı:", k)

# while ilə hasil (1*2*3*4)
p = 1
n = 1
while n <= 5:
    if n == 5:
        break  # 5-də dayandır
    p *= n
    n += 1
print("Hasil:", p)`
          }
        }
      ]
    }
  ];
})(window);
