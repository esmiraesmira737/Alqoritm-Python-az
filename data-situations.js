/* ==========================================================================
   PyDİM — Situasiya Məsələləri (5 ədəd 3 hissəli DİM Situasiya Tapşırığı)
   ========================================================================== */

(function (global) {
  global.SITUATION_TASKS = [
    {
      id: "sit-1",
      title: "Situasiya 1: Avtomatlaşdırılmış Elektrik Sayğacı",
      context: `Bakı şəhərində ağıllı elektrik sayğacı aylıq sərf olunan kilovat-saat (kVt·saat) miqdarına görə ödənişi hesablayır. Tarif qaydası belədir: ilk 300 kVt·saat üçün 1 kVt·saat = 0.08 AZN, 300 kVt·saatdan artıq olan hər 1 kVt·saat üçün isə 0.13 AZN hesablanır.`,
      subQuestions: [
        "1) Alqoritmin növünü və məntiqi analizini müəyyən edin: 450 kVt·saat sərfiyyat olduqda ödəniş neçə AZN olar?",
        "2) Buraxılmış sətri tamamlayın: `if serf <= 300: mebleg = serf * 0.08` şərtindən sonra `else:` blokunda `mebleg = ...` necə yazılmalıdır?",
        "3) Parametr kimi `serf` qəbul edib ümumi ödənişi `round(..., 2)` ilə qaytaran `hesabla(serf)` funksiyasını yazın."
      ],
      starterCode: `def hesabla(serf):
    # Kodunuzu buraya yazın
    if serf <= 300:
        mebleg = serf * 0.08
    else:
        mebleg = 0  # Bu sətri düzəldin
    return round(mebleg, 2)

print("250 kVt·saat:", hesabla(250))
print("450 kVt·saat:", hesabla(450))`,
      solutionExplanation: `
        <p><strong>1) Analiz:</strong> Bu, <em>budaqlanan alqoritmdir</em>. 450 kVt·saat üçün: ilk 300 × 0.08 = 24 AZN, artıq qalan (450 - 300) = 150 kVt·saat × 0.13 = 19.5 AZN. Cəmi: <strong>43.5 AZN</strong>.</p>
        <p><strong>2) Buraxılmış sətir:</strong> <code>mebleg = 300 * 0.08 + (serf - 300) * 0.13</code></p>
        <p><strong>3) Tam funksiya:</strong></p>
      `,
      solutionCode: `def hesabla(serf):
    if serf <= 300:
        mebleg = serf * 0.08
    else:
        mebleg = 300 * 0.08 + (serf - 300) * 0.13
    return round(mebleg, 2)`
    },
    {
      id: "sit-2",
      title: "Situasiya 2: Abituriyentlərin İmtahan Ballarının Təhlili",
      context: `Müəllim 11-ci sinif şagirdlərinin sınaq imtahanından topladığı balları siyahıda saxlayır: <code>ballar = [540, 680, 415, 290, 610, 505]</code>. Keçid balı 500 və daha yuxarı hesab olunur.`,
      subQuestions: [
        "1) Verilmiş siyahıda neçə şagirdin balı 500 və daha yuxarıdır? Ən yüksək və ən aşağı bal arasındakı fərq nə qədərdir?",
        "2) Dövri alqoritmdə 500-dən yuxarı balları saymaq üçün hansı şablon dəyişəndən istifadə olunur və başlanğıc qiyməti neçə olur?",
        "3) Ballar siyahısını qəbul edib keçənlərin sayını və ədədi ortasını qaytaran `analiz_et(siyahi)` funksiyasını yazın."
      ],
      starterCode: `def analiz_et(siyahi):
    # Keçənlərin sayını və onların ədədi ortasını tapın
    say = 0
    cem = 0
    # Dövrü buraya yazın
    return say, 0

ballar = [540, 680, 415, 290, 610, 505]
print("Nəticə (say, orta):", analiz_et(ballar))`,
      solutionExplanation: `
        <p><strong>1) Analiz:</strong> 500+ ballar: 540, 680, 610, 505 → <strong>4 şagird</strong>. Fərq: 680 - 290 = <strong>390 bal</strong>.</p>
        <p><strong>2) Sayğac şablonu:</strong> <code>say = 0</code> (sayğac) və <code>cem = 0</code> (toplayıcı) götürülür.</p>
      `,
      solutionCode: `def analiz_et(siyahi):
    say = 0
    cem = 0
    for b in siyahi:
        if b >= 500:
            say += 1
            cem += b
    orta = round(cem / say, 2) if say > 0 else 0
    return say, orta`
    },
    {
      id: "sit-3",
      title: "Situasiya 3: Şifrə Təhlükəsizliyinin Yoxlanılması",
      context: `Elektron məktəb portalı qeydiyyat zamanı istifadəçinin daxil etdiyi şifrənin etibarlılığını yoxlayır. Şifrə etibarlı sayılır əgər: uzunluğu ən azı 8 simvol olsun, tərkibində ən azı 1 rəqəm və ən azı 1 böyük hərf olsun.`,
      subQuestions: [
        "1) <code>'Baki2026'</code> və <code>'baki26'</code> şifrələrindən hansı etibarlıdır və niyə?",
        "2) Sətirdəki simvolun rəqəm olub-olmadığını yoxlayan Python metodu hansıdır?",
        "3) Parametr kimi `sifre` qəbul edib etibarlıdırsa `True`, əks halda `False` qaytaran `yoxla_sifre(sifre)` funksiyasını yazın."
      ],
      starterCode: `def yoxla_sifre(sifre):
    if len(sifre) < 8:
        return False
    reqem_var = False
    boyuk_var = False
    # Simvolları yoxlayın
    return reqem_var and boyuk_var

print("Baki2026 ->", yoxla_sifre("Baki2026"))
print("baki26 ->", yoxla_sifre("baki26"))`,
      solutionExplanation: `
        <p><strong>1) Analiz:</strong> <code>'Baki2026'</code> (uzunluğu 8, 'B' böyük hərf, rəqəmlər var) → <strong>Etibarlıdır</strong>. <code>'baki26'</code> (uzunluğu 6 &lt; 8, böyük hərf yoxdur) → Etibarsızdır.</p>
        <p><strong>2) Metod:</strong> Rəqəm yoxlanışı üçün <code>.isdigit()</code>, böyük hərf üçün <code>'A' &lt;= ch &lt;= 'Z'</code> və ya <code>ch.isupper()</code> istifadə edilir.</p>
      `,
      solutionCode: `def yoxla_sifre(sifre):
    if len(sifre) < 8:
        return False
    reqem_var = False
    boyuk_var = False
    for ch in sifre:
        if ch.isdigit():
            reqem_var = True
        if ch.isupper():
            boyuk_var = True
    return reqem_var and boyuk_var`
    },
    {
      id: "sit-4",
      title: "Situasiya 4: Bankomatın Əskinas Paylama Alqoritmi",
      context: `Bankomat müştərinin istədiyi <code>M</code> məbləğini (10-un misli olan natural ədəd) ən az sayda əskinasla verməlidir. Mövcud əskinaslar: 100, 50, 20 və 10 AZN.`,
      subQuestions: [
        "1) Müştəri 380 AZN çıxarmaq istədikdə cəmi neçə ədəd əskinas veriləcək?",
        "2) Əskinas sayını tapmaq və qalan məbləği yeniləmək üçün hansı iki hesab operatorundan istifadə olunur?",
        "3) `M` məbləğini qəbul edib ümumi əskinas sayını qaytaran `eskinas_sayi(M)` funksiyasını yazın."
      ],
      starterCode: `def eskinas_sayi(M):
    say = 0
    for e in [100, 50, 20, 10]:
        # Buraxılmış hissəni yazın
        pass
    return say

print("380 AZN üçün əskinas sayı:", eskinas_sayi(380))
print("170 AZN üçün əskinas sayı:", eskinas_sayi(170))`,
      solutionExplanation: `
        <p><strong>1) Analiz:</strong> 380 = 3×100 + 1×50 + 1×20 + 1×10 → Cəmi <strong>6 əskinas</strong>.</p>
        <p><strong>2) Operatorlar:</strong> Tam bölmə <code>//</code> (sayı tapmaq üçün) və qalıq <code>%</code> (qalan məbləği yeniləmək üçün).</p>
      `,
      solutionCode: `def eskinas_sayi(M):
    say = 0
    for e in [100, 50, 20, 10]:
        say += M // e
        M = M % e
    return say`
    },
    {
      id: "sit-5",
      title: "Situasiya 5: Elektron Məktublarda Söz Statistikası",
      context: `Mətn redaktorunda istifadəçinin yazdığı cümlədəki sözlərin sayını, ən uzun sözü və palindrom (tərsinə oxunuşu özünə bərabər olan, məsələn "ata", "kələk") sözlərin sayını tapan modul hazırlanır.`,
      subQuestions: [
        "1) <code>'ata Bakıda kələk və ana sözlərini yazdı'</code> cümləsində neçə palindrom söz var?",
        "2) Cümləni sözlərə ayırmaq və hər sözü tərsinə çevirmək üçün hansı Python vasitələrindən istifadə olunur?",
        "3) Cümləni qəbul edib palindrom sözlərin sayını qaytaran `palindrom_say(metn)` funksiyasını yazın."
      ],
      starterCode: `def palindrom_say(metn):
    sozler = metn.lower().split()
    say = 0
    # Palindromları sayın
    return say

cumle = "Ata Bakıda kələk və ana sözlərini yazdı"
print("Palindrom sayı:", palindrom_say(cumle))`,
      solutionExplanation: `
        <p><strong>1) Analiz:</strong> Palindrom sözlər: <em>ata</em>, <em>kələk</em>, <em>ana</em> → Cəmi <strong>3 söz</strong>.</p>
        <p><strong>2) Vasitələr:</strong> Sözlərə ayırmaq üçün <code>.split()</code>, tərsinə çevirmək üçün isə <code>soz[::-1]</code> kəsməsindən istifadə olunur.</p>
      `,
      solutionCode: `def palindrom_say(metn):
    sozler = metn.lower().split()
    say = 0
    for s in sozler:
        if s == s[::-1]:
            say += 1
    return say`
    }
  ];
})(window);
