/* ==========================================================================
   PyDİM — Yaddaş Vərəqi (Axtarışlı İmtahan Qısa Məlumat Cədvəli)
   ========================================================================== */

(function (global) {
  global.CHEATSHEET_ITEMS = [
    // Sətir metodları
    { cat: "Sətir metodları", syntax: "s.upper()", desc: "Bütün simvolları böyük hərfə çevirir", example: "'baki'.upper() → 'BAKI'" },
    { cat: "Sətir metodları", syntax: "s.lower()", desc: "Bütün simvolları kiçik hərfə çevirir", example: "'BAKI'.lower() → 'baki'" },
    { cat: "Sətir metodları", syntax: "s.capitalize()", desc: "Yalnız ilk hərfi böyüdür, qalanını kiçildir", example: "'baki şəhəri'.capitalize() → 'Baki şəhəri'" },
    { cat: "Sətir metodları", syntax: "s.title()", desc: "Hər sözün ilk hərfini böyüdür", example: "'python dili'.title() → 'Python Dili'" },
    { cat: "Sətir metodları", syntax: "s.count(sub)", desc: "Alt sətrin neçə dəfə rast gəlindiyini sayır", example: "'banana'.count('a') → 3" },
    { cat: "Sətir metodları", syntax: "s.find(sub)", desc: "Alt sətrin ilk indeksini qaytarır (yoxdursa -1)", example: "'python'.find('th') → 2" },
    { cat: "Sətir metodları", syntax: "s.replace(a, b)", desc: "a alt sətrini b ilə əvəz edir", example: "'dim25'.replace('25', '26') → 'dim26'" },
    { cat: "Sətir metodları", syntax: "s.split(sep)", desc: "Sətri ayırıcıya görə bölüb siyahı (list) qaytarır", example: "'a,b,c'.split(',') → ['a', 'b', 'c']" },
    { cat: "Sətir metodları", syntax: "sep.join(list)", desc: "Siyahı elementlərini sep ilə birləşdirib sətir edir", example: "'-'.join(['a', 'b']) → 'a-b'" },
    { cat: "Sətir metodları", syntax: "s.strip()", desc: "Əvvəlki və sondakı boşluqları silir", example: "'  hi  '.strip() → 'hi'" },
    { cat: "Sətir metodları", syntax: "s.isdigit()", desc: "Yalnız rəqəmlərdən ibarətdirsə True qaytarır", example: "'2026'.isdigit() → True" },
    { cat: "Sətir metodları", syntax: "s.isalpha()", desc: "Yalnız hərflərdən ibarətdirsə True qaytarır", example: "'Baki'.isalpha() → True" },
    { cat: "Sətir metodları", syntax: "s[start:stop:step]", desc: "Sətirdən və ya siyahıdan kəsmə (stop daxil deyil)", example: "'abcde'[::-1] → 'edcba'" },

    // Siyahı metodları
    { cat: "Siyahı metodları", syntax: "a.append(x)", desc: "Siyahının sonuna x elementini əlavə edir", example: "a = [1, 2]; a.append(3) → [1, 2, 3]" },
    { cat: "Siyahı metodları", syntax: "a.insert(i, x)", desc: "i indeksinə x elementini yerləşdirir", example: "a.insert(0, 99)" },
    { cat: "Siyahı metodları", syntax: "a.remove(x)", desc: "İlk rast gəlinən x qiymətini silir", example: "a.remove(2)" },
    { cat: "Siyahı metodları", syntax: "a.pop(i)", desc: "i indeksli elementi (və ya sonuncunu) silib qaytarır", example: "son = a.pop()" },
    { cat: "Siyahı metodları", syntax: "a.sort()", desc: "Siyahını yerində (in-place) artan sıra ilə düzür", example: "a.sort(reverse=True)" },
    { cat: "Siyahı metodları", syntax: "a.reverse()", desc: "Siyahını yerində tərsinə çevirir", example: "a.reverse()" },
    { cat: "Siyahı metodları", syntax: "a.count(x)", desc: "Siyahıda x elementinin sayını qaytarır", example: "[1, 2, 1].count(1) → 2" },

    // Daxili funksiyalar
    { cat: "Daxili funksiyalar", syntax: "len(x)", desc: "Sətir və ya siyahının uzunluğunu qaytarır", example: "len('Baki') → 4" },
    { cat: "Daxili funksiyalar", syntax: "type(x)", desc: "Dəyişənin məlumat tipini qaytarır", example: "type(3.5) → <class 'float'>" },
    { cat: "Daxili funksiyalar", syntax: "abs(x)", desc: "Ədədin modulunu qaytarır", example: "abs(-15) → 15" },
    { cat: "Daxili funksiyalar", syntax: "round(x, n)", desc: "n onluq mərtəbəyə qədər yuvarlaqlaşdırır", example: "round(3.146, 2) → 3.15" },
    { cat: "Daxili funksiyalar", syntax: "pow(a, b)", desc: "a üstü b hesablayır (a ** b)", example: "pow(2, 4) → 16" },
    { cat: "Daxili funksiyalar", syntax: "max() / min() / sum()", desc: "Ən böyük, ən kiçik və cəmi tapır", example: "sum([2, 5, 3]) → 10" },
    { cat: "Daxili funksiyalar", syntax: "sorted(x)", desc: "Sıralanmış yeni siyahı qaytarır (əslini dəyişmir)", example: "sorted([3, 1, 2]) → [1, 2, 3]" },
    { cat: "Daxili funksiyalar", syntax: "reversed(x)", desc: "Ardıcıllığı tərsinə çevirən iterator qaytarır", example: "list(reversed([1, 2])) → [2, 1]" },
    { cat: "Daxili funksiyalar", syntax: "math.sqrt(x)", desc: "Kvadrat kök alır (import math tələb edir)", example: "math.sqrt(49) → 7.0" },

    // Operatorlar və Escape ardıcıllıqları
    { cat: "Operatorlar & Escape", syntax: "// və %", desc: "Tam bölmə (//) və bölmədən alınan qalıq (%)", example: "17 // 5 → 3, 17 % 5 → 2" },
    { cat: "Operatorlar & Escape", syntax: "**", desc: "Qüvvətə yüksəltmə (sağdan sola hesablanır)", example: "2 ** 3 ** 2 → 512" },
    { cat: "Operatorlar & Escape", syntax: "in / not in", desc: "Elementin və ya alt sətrin daxil olmasını yoxlayır", example: "'a' in 'baki' → True" },
    { cat: "Operatorlar & Escape", syntax: "\\n", desc: "Yeni sətrə keçid (Newline) escape simvolu", example: "print('Salam\\nBakı')" },
    { cat: "Operatorlar & Escape", syntax: "\\t", desc: "Üfüqi tabulyasiya (Tab boşluğu)", example: "print('Ad\\tBal')" },
    { cat: "Operatorlar & Escape", syntax: "sep / end", desc: "print() ayırıcı və sonluq parametrləri", example: "print(1, 2, sep='-', end='!')" }
  ];
})(window);
