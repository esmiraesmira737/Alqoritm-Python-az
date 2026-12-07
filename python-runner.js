/* ==========================================================================
   PyDİM — Brauzer Daxili Python 3 İcra Mühərriki (Skulpt)
   ========================================================================== */

(function (global) {
  function builtinRead(filename) {
    if (
      typeof Sk === "undefined" ||
      Sk.builtinFiles === undefined ||
      Sk.builtinFiles["files"][filename] === undefined
    ) {
      throw "Fayl tapılmadı: '" + filename + "'";
    }
    return Sk.builtinFiles["files"][filename];
  }

  function translateError(errStr) {
    if (errStr.indexOf("SyntaxError") !== -1) {
      return "Sintaksis xətası (SyntaxError): İki nöqtə (:), mötərizə, dırnaq və ya boşluq (indentation) qaydasını yoxlayın.\n\n" + errStr;
    }
    if (errStr.indexOf("IndentationError") !== -1) {
      return "Sətir başı boşluq xətası (IndentationError): Blok daxilindəki (if, for, while, def) boşluqları 4 probel olaraq düzəldin.\n\n" + errStr;
    }
    if (errStr.indexOf("NameError") !== -1) {
      return "Ad xətası (NameError): Təyin olunmamış dəyişən və ya funksiya adı istifadə edilib.\n\n" + errStr;
    }
    if (errStr.indexOf("TypeError") !== -1) {
      return "Tip xətası (TypeError): Uyğun olmayan məlumat tipləri üzərində əməliyyat aparılıb (məsələn, str + int).\n\n" + errStr;
    }
    if (errStr.indexOf("ValueError") !== -1) {
      return "Dəyər xətası (ValueError): Daxil edilən dəyər gözlənilən tipə çevrilə bilmir (məsələn, int('abc')).\n\n" + errStr;
    }
    if (errStr.indexOf("ZeroDivisionError") !== -1) {
      return "Sıfıra bölmə xətası (ZeroDivisionError): Riyazi olaraq 0-a bölmək olmaz.\n\n" + errStr;
    }
    if (errStr.indexOf("IndexError") !== -1) {
      return "İndeks xətası (IndexError): Sətir və ya siyahının hüdudlarından kənar indeksə müraciət edilib.\n\n" + errStr;
    }
    if (errStr.indexOf("TimeLimitError") !== -1) {
      return "Vaxt limiti xətası: Proqram çox uzun müddət icra olundu (sonsuz dövr `while` şərtini yoxlayın).\n\n" + errStr;
    }
    return errStr;
  }

  async function runPython(code, stdinText) {
    if (typeof Sk === "undefined") {
      return {
        ok: false,
        output: "",
        error:
          "Python mühərriki (Skulpt) hələ yüklənməyib və ya internet bağlantısı yoxdur. Zəhmət olmasa səhifəni yeniləyin."
      };
    }

    var outputBuffer = "";
    var stdinLines = (stdinText || "").replace(/\r\n/g, "\n").split("\n");
    var hasPredefinedStdin = (stdinText || "").trim().length > 0;
    var stdinIndex = 0;

    Sk.pre = "consoleOutput";
    Sk.configure({
      output: function (text) {
        outputBuffer += text;
      },
      read: builtinRead,
      __future__: Sk.python3,
      execLimit: 5000,
      inputfun: function (promptText) {
        if (promptText) {
          outputBuffer += promptText;
        }
        if (hasPredefinedStdin && stdinIndex < stdinLines.length) {
          var val = stdinLines[stdinIndex++];
          outputBuffer += val + "\n";
          return val;
        }
        var userVal = global.prompt(promptText || "Dəyər daxil edin (input):");
        if (userVal === null) {
          userVal = "";
        }
        outputBuffer += userVal + "\n";
        return userVal;
      },
      inputfunTakesPrompt: true
    });

    try {
      await Sk.misceval.asyncToPromise(function () {
        return Sk.importMainWithBody("<stdin>", false, code, true);
      });
      return {
        ok: true,
        output: outputBuffer || "(Proqram uğurla icra olundu, ekrana heç nə çap edilmədi)",
        error: ""
      };
    } catch (err) {
      return {
        ok: false,
        output: outputBuffer,
        error: translateError(err.toString())
      };
    }
  }

  function enableTabIndent(textarea) {
    if (!textarea) return;
    textarea.addEventListener("keydown", function (e) {
      if (e.key === "Tab") {
        e.preventDefault();
        var start = this.selectionStart;
        var end = this.selectionEnd;
        this.value =
          this.value.substring(0, start) + "    " + this.value.substring(end);
        this.selectionStart = this.selectionEnd = start + 4;
      }
    });
  }

  global.PythonRunner = {
    run: runPython,
    enableTabIndent: enableTabIndent
  };
})(window);
