const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  ImageRun, AlignmentType, HeadingLevel, BorderStyle, WidthType,
  ShadingType, PageNumber, Header, Footer, LevelFormat, TabStopType
} = require("docx");

const FIG = "../figures/";
function img(file, w, h) {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 120, after: 60 },
    children: [ new ImageRun({
      type: "png", data: fs.readFileSync(FIG + file),
      transformation: { width: w, height: h }
    })]
  });
}
function caption(text) {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 200 },
    children: [ new TextRun({ text, italics: true, size: 20 }) ]
  });
}
// Gerekce: justified govde paragrafi
function p(text, opts = {}) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    spacing: { line: 360, after: 160 }, // 1.5 satir araligi (240*1.5=360)
    children: [ new TextRun({ text, size: 24 }) ],
    ...opts
  });
}
function h1(text) {
  return new Paragraph({ heading: HeadingLevel.HEADING_1, spacing: { before: 280, after: 160 },
    children: [ new TextRun({ text }) ] });
}
function h2(text) {
  return new Paragraph({ heading: HeadingLevel.HEADING_2, spacing: { before: 200, after: 120 },
    children: [ new TextRun({ text }) ] });
}
function bullet(text) {
  return new Paragraph({ numbering: { reference: "b", level: 0 },
    spacing: { line: 360, after: 80 },
    children: [ new TextRun({ text, size: 24 }) ] });
}
function refItem(text) {
  return new Paragraph({ numbering: { reference: "refs", level: 0 },
    alignment: AlignmentType.JUSTIFIED, spacing: { line: 300, after: 120 },
    children: [ new TextRun({ text, size: 22 }) ] });
}

// --- Tablo yardimcisi ---
const bd = { style: BorderStyle.SINGLE, size: 1, color: "888888" };
const borders = { top: bd, bottom: bd, left: bd, right: bd };
function cell(text, w, opts = {}) {
  return new TableCell({
    borders, width: { size: w, type: WidthType.DXA },
    margins: { top: 60, bottom: 60, left: 100, right: 100 },
    shading: opts.head ? { fill: "D5E8F0", type: ShadingType.CLEAR } : undefined,
    children: [ new Paragraph({ alignment: opts.center ? AlignmentType.CENTER : AlignmentType.LEFT,
      children: [ new TextRun({ text, bold: !!opts.head, size: 22 }) ] }) ]
  });
}

const doc = new Document({
  styles: {
    default: { document: { run: { font: "Times New Roman", size: 24 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 28, bold: true, font: "Times New Roman", color: "000000" },
        paragraph: { spacing: { before: 280, after: 160 }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 26, bold: true, font: "Times New Roman", color: "000000" },
        paragraph: { spacing: { before: 200, after: 120 }, outlineLevel: 1 } },
    ]
  },
  numbering: { config: [
    { reference: "b", levels: [{ level: 0, format: LevelFormat.BULLET, text: "\u2022",
      alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
    { reference: "refs", levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "[%1]",
      alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 600, hanging: 420 } } } }] },
  ]},
  sections: [{
    properties: { page: {
      size: { width: 11906, height: 16838 }, // A4
      margin: { top: 1417, right: 1417, bottom: 1417, left: 1417 } // 2.5 cm
    }},
    footers: { default: new Footer({ children: [ new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [ new TextRun({ children: [PageNumber.CURRENT], size: 20 }) ] }) ] }) },
    children: [
      // ---- BASLIK ----
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 80 },
        children: [ new TextRun({ text: "Video Tabanl\u0131 Yaya Yo\u011funlu\u011fu Analizi ile Kalabal\u0131k G\u00fcvenli\u011fi \u0130\u00e7in Arka Plan \u00c7\u0131kar\u0131m\u0131 Temelli Bir Karar Destek Sistemi", bold: true, size: 32 }) ] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 40 },
        children: [ new TextRun({ text: "A Background-Subtraction-Based Decision Support System for Crowd Safety via Video Pedestrian Density Analysis", italics: true, size: 22 }) ] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 40 },
        children: [ new TextRun({ text: "[\u00d6\u011frenci Ad\u0131 Soyad\u0131]", size: 24 }) ] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 240 },
        children: [ new TextRun({ text: "Yaz\u0131l\u0131m M\u00fchendisli\u011fi B\u00f6l\u00fcm\u00fc", size: 22 }) ] }),

      // ---- OZET ----
      h1("\u00d6zet"),
      p("Kalabal\u0131k ortamlarda g\u00fcvenli\u011fin sa\u011flanmas\u0131, kamu alanlar\u0131n\u0131n y\u00f6netiminde kritik bir m\u00fchendislik problemidir. Bu \u00e7al\u0131\u015fmada, sabit bir kamera g\u00f6r\u00fcnt\u00fcs\u00fc \u00fczerinde yaya yo\u011funlu\u011funu otomatik olarak izleyen ve risk seviyesini s\u0131n\u0131fland\u0131ran arka plan \u00e7\u0131kar\u0131m\u0131 (background subtraction) temelli bir karar destek sistemi \u00f6nerilmektedir. Sistem; \u00f6n i\u015fleme, segmentasyon, \u00f6zellik \u00e7\u0131kar\u0131m\u0131, b\u00f6lgesel doluluk analizi ve histerezis tabanl\u0131 karar mekanizmas\u0131 olmak \u00fczere alt\u0131 a\u015famal\u0131 bir boru hatt\u0131 (pipeline) \u00fczerine kurulmu\u015ftur. Segmentasyon a\u015famas\u0131nda iki yayg\u0131n y\u00f6ntem, Gauss kar\u0131\u015f\u0131m modeli tabanl\u0131 MOG2 ve K-en yak\u0131n kom\u015fu tabanl\u0131 KNN arka plan \u00e7\u0131kar\u0131c\u0131lar\u0131, ayn\u0131 veri \u00fczerinde kar\u015f\u0131la\u015ft\u0131r\u0131lm\u0131\u015ft\u0131r. 768x576 \u00e7\u00f6z\u00fcn\u00fcrl\u00fc\u011f\u00fcndeki 795 kareli a\u00e7\u0131k alan g\u00f6zetleme videosu \u00fczerinde yap\u0131lan deneyler, her iki y\u00f6ntemin de kayna\u011f\u0131n 10 kare/saniyelik h\u0131z\u0131n\u0131n \u00e7ok \u00fczerinde, ger\u00e7ek zamanl\u0131 (60 FPS'in \u00fczerinde) \u00e7al\u0131\u015ft\u0131\u011f\u0131n\u0131 ve ortalama 5 dolay\u0131nda yaya tespit etti\u011fini g\u00f6stermi\u015ftir. Kareyi 3x3 b\u00f6lgeye ay\u0131ran mekansal analiz, kalabal\u0131\u011f\u0131n belirli b\u00f6lgelerde yo\u011funla\u015ft\u0131\u011f\u0131n\u0131 ortaya koymu\u015ftur. \u00d6nerilen histerezisli karar mekanizmas\u0131, tek e\u015fikli bir temel y\u00f6nteme k\u0131yasla durum de\u011fi\u015fim (titre\u015fim) say\u0131s\u0131n\u0131 yakla\u015f\u0131k %60-70 oran\u0131nda azaltarak \u00fc\u00e7 seviyeli (G\u00fcvenli, Uyar\u0131, Kritik) kararl\u0131 bir uyar\u0131 \u00fcretimi sa\u011flam\u0131\u015ft\u0131r. Sonu\u00e7lar, klasik bilgisayarl\u0131 g\u00f6r\u00fc y\u00f6ntemlerinin, e\u011fitim verisi gerektirmeden ger\u00e7ek zamanl\u0131 kalabal\u0131k izleme uygulamalar\u0131 i\u00e7in elveri\u015fli oldu\u011funu g\u00f6stermektedir."),
      new Paragraph({ spacing: { after: 240 }, alignment: AlignmentType.JUSTIFIED,
        children: [ new TextRun({ text: "Anahtar Kelimeler: ", bold: true, size: 24 }),
          new TextRun({ text: "video segmentasyonu, arka plan \u00e7\u0131kar\u0131m\u0131, kalabal\u0131k analizi, karar destek sistemi, bilgisayarl\u0131 g\u00f6r\u00fc", size: 24 }) ] }),

      // ---- 1. GIRIS ----
      h1("1. Giri\u015f"),
      p("Kentsel n\u00fcfusun ve toplu etkinliklerin artmas\u0131yla birlikte, kamuya a\u00e7\u0131k alanlarda yaya yo\u011funlu\u011funun izlenmesi \u00f6nemli bir g\u00fcvenlik gereksinimi haline gelmi\u015ftir. A\u015f\u0131r\u0131 kalabal\u0131kla\u015fma; izdiham, panik ve acil durum tahliyesinin g\u00fc\u00e7le\u015fmesi gibi ciddi risklere yol a\u00e7abilmektedir. Bu nedenle, video g\u00f6zetleme sistemlerinden elde edilen g\u00f6r\u00fcnt\u00fclerin otomatik olarak analiz edilerek karar vericilere zaman\u0131nda uyar\u0131 sa\u011flanmas\u0131, modern ak\u0131ll\u0131 \u015fehir altyap\u0131lar\u0131n\u0131n vazge\u00e7ilmez bir bile\u015fenidir."),
      p("Yaya yo\u011funlu\u011funun belirlenmesinde kullan\u0131lan y\u00f6ntemler genel olarak iki grupta toplanabilir: derin \u00f6\u011frenme tabanl\u0131 yo\u011funluk haritas\u0131 yakla\u015f\u0131mlar\u0131 ve klasik bilgisayarl\u0131 g\u00f6r\u00fc tabanl\u0131 hareket segmentasyonu yakla\u015f\u0131mlar\u0131. Derin \u00f6\u011frenme y\u00f6ntemleri y\u00fcksek do\u011fruluk sunsa da, b\u00fcy\u00fck etiketli veri k\u00fcmeleri ve y\u00fcksek hesaplama g\u00fcc\u00fc gerektirmektedir. Buna kar\u015f\u0131n, sabit kameralardan elde edilen g\u00f6r\u00fcnt\u00fclerde arka plan \u00e7\u0131kar\u0131m\u0131 temelli y\u00f6ntemler, e\u011fitim verisi gerektirmeden ve d\u00fc\u015f\u00fck hesaplama maliyetiyle ger\u00e7ek zamanl\u0131 \u00e7al\u0131\u015fabilmektedir."),
      p("Bu \u00e7al\u0131\u015fman\u0131n amac\u0131, sabit bir kamera g\u00f6r\u00fcnt\u00fcs\u00fc \u00fczerinde \u00e7al\u0131\u015fan, e\u011fitim verisi gerektirmeyen ve ger\u00e7ek zamanl\u0131 i\u015fleyebilen bir yaya yo\u011funlu\u011fu karar destek sistemi tasarlamakt\u0131r. \u00c7al\u0131\u015fman\u0131n teknik katk\u0131lar\u0131 \u015funlard\u0131r: (i) iki farkl\u0131 arka plan \u00e7\u0131kar\u0131m\u0131 y\u00f6nteminin (MOG2 ve KNN) ayn\u0131 veri \u00fczerinde nicel kar\u015f\u0131la\u015ft\u0131r\u0131lmas\u0131, (ii) g\u00f6r\u00fcnt\u00fcy\u00fc \u0131zgaraya b\u00f6lerek mekansal yo\u011funluk da\u011f\u0131l\u0131m\u0131n\u0131 \u00e7\u0131karan b\u00f6lgesel bir analiz katman\u0131 ve (iii) durum dalgalanmalar\u0131n\u0131 bast\u0131ran histerezis tabanl\u0131 \u00fc\u00e7 seviyeli bir risk karar mekanizmas\u0131. \u00c7al\u0131\u015fma; problem tan\u0131m\u0131, ilgili literat\u00fcr, metodoloji, deneysel bulgular, tart\u0131\u015fma ve sonu\u00e7 b\u00f6l\u00fcmlerinden olu\u015fmaktad\u0131r."),

      // ---- 2. LITERATUR ----
      h1("2. Literat\u00fcr Taramas\u0131"),
      p("Arka plan \u00e7\u0131kar\u0131m\u0131, bilgisayarl\u0131 g\u00f6r\u00fcde hareketli nesnelerin segmentasyonu i\u00e7in yayg\u0131n kullan\u0131lan temel bir tekniktir. Stauffer ve Grimson [1], her piksel i\u00e7in Gauss kar\u0131\u015f\u0131m modeli (GMM) kullanan uyarlamal\u0131 bir arka plan modeli \u00f6nererek bu alan\u0131n temelini atm\u0131\u015flard\u0131r. KaewTraKulPong ve Bowden [2], g\u00f6lge tespiti ekleyerek bu modeli iyile\u015ftirmi\u015ftir. Zivkovic [3], bile\u015fen say\u0131s\u0131n\u0131 piksel baz\u0131nda otomatik se\u00e7en geli\u015ftirilmi\u015f bir uyarlamal\u0131 GMM (MOG2) sunmu\u015f; Zivkovic ve van der Heijden [4] ise piksel ba\u015f\u0131na verimli yo\u011funluk kestirimi ile bu yakla\u015f\u0131m\u0131 daha da geli\u015ftirmi\u015ftir."),
      p("Arka plan modelleme alan\u0131ndaki y\u00f6ntemler \u00e7e\u015fitli derleme \u00e7al\u0131\u015fmalar\u0131nda sistematik olarak incelenmi\u015ftir. Piccardi [5] temel arka plan \u00e7\u0131kar\u0131m\u0131 tekniklerini kar\u015f\u0131la\u015ft\u0131rmal\u0131 olarak de\u011ferlendirmi\u015f; Bouwmans [6] ise geleneksel ve g\u00fcncel yakla\u015f\u0131mlar\u0131 kapsaml\u0131 bir \u00e7er\u00e7evede ele alm\u0131\u015ft\u0131r. Bu derlemeler, MOG2 ve KNN gibi parametrik olmayan ve uyarlamal\u0131 y\u00f6ntemlerin g\u00f6zetleme senaryolar\u0131nda dengeli bir h\u0131z-do\u011fruluk profili sundu\u011funu vurgulamaktad\u0131r."),
      p("Kalabal\u0131k analizi ve yaya yo\u011funlu\u011fu kestirimi de yo\u011fun \u00e7al\u0131\u015f\u0131lan bir aland\u0131r. Zhan ve di\u011f. [7] kalabal\u0131k analizini genel bir bak\u0131\u015f a\u00e7\u0131s\u0131yla derlemi\u015f; Li ve di\u011f. [8] kalabal\u0131k sahne analizini g\u00f6zetleme ba\u011flam\u0131nda incelemi\u015ftir. Ryan ve di\u011f. [9] \u00e7oklu yerel \u00f6zellikler kullanarak kalabal\u0131k say\u0131m\u0131 ger\u00e7ekle\u015ftirmi\u015f, Saleh ve di\u011f. [10] ise g\u00f6rsel g\u00f6zetleme i\u00e7in kalabal\u0131k yo\u011funlu\u011fu kestirimi ve say\u0131m\u0131 \u00fczerine g\u00fcncel bir derleme sunmu\u015ftur. Daha yak\u0131n d\u00f6nemde Sindagi ve Patel [11], evri\u015fimli sinir a\u011flar\u0131 (CNN) tabanl\u0131 tek g\u00f6r\u00fcnt\u00fcl\u00fc kalabal\u0131k say\u0131m\u0131 ve yo\u011funluk kestirimi y\u00f6ntemlerini derlemi\u015ftir."),
      p("Literat\u00fcr incelendi\u011finde, derin \u00f6\u011frenme tabanl\u0131 y\u00f6ntemlerin y\u00fcksek do\u011fruluk sundu\u011fu ancak veri ve hesaplama maliyetinin y\u00fcksek oldu\u011fu g\u00f6r\u00fclmektedir. Bu \u00e7al\u0131\u015fma, sabit kamera senaryolar\u0131nda d\u00fc\u015f\u00fck maliyetli ve e\u011fitim gerektirmeyen klasik segmentasyon y\u00f6ntemlerini, mekansal analiz ve karar mekanizmas\u0131yla birle\u015ftirerek pratik bir karar destek sistemi \u00f6nermesi y\u00f6n\u00fcyle bu bo\u015flu\u011fu hedeflemektedir. Uygulamada OpenCV k\u00fct\u00fcphanesi [12] kullan\u0131lm\u0131\u015ft\u0131r."),

      // ---- 3. METODOLOJI ----
      h1("3. Materyal ve Metodoloji"),
      p("Bu b\u00f6l\u00fcmde \u00f6nerilen sistemin bile\u015fenleri sistematik olarak a\u00e7\u0131klanmaktad\u0131r. Sistemin genel mimarisi \u015eekil 1'de g\u00f6sterilmektedir."),
      img("fig_architecture.png", 540, 270),
      caption("\u015eekil 1. \u00d6nerilen karar destek sisteminin genel mimarisi ve i\u015flem ak\u0131\u015f\u0131."),

      h2("3.1. Veri A\u00e7\u0131klamas\u0131"),
      p("\u00c7al\u0131\u015fmada, sabit bir kamerayla a\u00e7\u0131k bir meydanda kaydedilmi\u015f, yayalar\u0131n hareket halinde oldu\u011fu standart bir g\u00f6zetleme video dizisi kullan\u0131lm\u0131\u015ft\u0131r. Video, 768x576 piksel \u00e7\u00f6z\u00fcn\u00fcrl\u00fc\u011f\u00fcnde olup saniyede 10 kare h\u0131z\u0131nda toplam 795 kareden olu\u015fmaktad\u0131r. Sabit kamera ve g\u00f6reli olarak de\u011fi\u015fmeyen arka plan, arka plan \u00e7\u0131kar\u0131m\u0131 temelli segmentasyon i\u00e7in uygun ko\u015fullar\u0131 sa\u011flamaktad\u0131r."),

      h2("3.2. Veri \u00d6n \u0130\u015fleme"),
      p("Her kare \u00f6nce gri tonlamaya d\u00f6n\u00fc\u015ft\u00fcr\u00fclm\u00fc\u015f, ard\u0131ndan 5x5 \u00e7ekirdekli Gauss bulan\u0131kla\u015ft\u0131rma uygulanm\u0131\u015ft\u0131r. Bu i\u015flem, sens\u00f6r g\u00fcr\u00fclt\u00fcs\u00fcn\u00fc azaltarak segmentasyon a\u015famas\u0131nda olu\u015fabilecek yanl\u0131\u015f tespitleri d\u00fc\u015f\u00fcrmeyi ama\u00e7lamaktad\u0131r. Gri tonlama, renk bilgisinin gereksiz oldu\u011fu hareket tespiti g\u00f6revinde hesaplama y\u00fck\u00fcn\u00fc azaltmaktad\u0131r."),

      h2("3.3. Video Segmentasyonu Y\u00f6ntemi"),
      p("Hareketli yayalar\u0131n arka plandan ayr\u0131\u015ft\u0131r\u0131lmas\u0131 i\u00e7in iki uyarlamal\u0131 arka plan \u00e7\u0131kar\u0131m\u0131 y\u00f6ntemi kar\u015f\u0131la\u015ft\u0131rmal\u0131 olarak kullan\u0131lm\u0131\u015ft\u0131r. Birincisi, her piksel i\u00e7in Gauss kar\u0131\u015f\u0131m modeli tutan ve bile\u015fen say\u0131s\u0131n\u0131 uyarlamal\u0131 se\u00e7en MOG2 y\u00f6ntemidir [3]. \u0130kincisi, piksel ge\u00e7mi\u015fi \u00fczerinde K-en yak\u0131n kom\u015fu yakla\u015f\u0131m\u0131yla \u00f6n plan/arka plan karar\u0131 veren KNN y\u00f6ntemidir. Her iki y\u00f6ntem de 300 karelik bir ge\u00e7mi\u015f penceresi ve g\u00f6lge tespiti etkin olacak \u015fekilde yap\u0131land\u0131r\u0131lm\u0131\u015ft\u0131r. Segmentasyon \u00e7\u0131kt\u0131s\u0131 olarak elde edilen \u00f6n plan maskesi, g\u00f6lge piksellerinin (de\u011feri 127 olan) elenmesi i\u00e7in 200 e\u015fi\u011fiyle ikili maskeye d\u00f6n\u00fc\u015ft\u00fcr\u00fclm\u00fc\u015ft\u00fcr."),

      h2("3.4. Morfolojik \u0130\u015fleme ve \u00d6zellik \u00c7\u0131kar\u0131m\u0131"),
      p("\u0130kili maske \u00fczerinde, k\u00fc\u00e7\u00fck g\u00fcr\u00fclt\u00fc bile\u015fenlerini temizlemek i\u00e7in a\u00e7ma (opening) ve yayalara ait b\u00f6lgeleri birle\u015ftirmek i\u00e7in geni\u015fletme (dilation) morfolojik i\u015flemleri uygulanm\u0131\u015ft\u0131r. Temizlenen maske \u00fczerinde d\u0131\u015f konturlar bulunmu\u015f ve alan\u0131 350 pikselin alt\u0131nda kalan konturlar g\u00fcr\u00fclt\u00fc kabul edilerek elenmi\u015ftir. Kalan her kontur bir yaya aday\u0131 olarak kabul edilmi\u015f ve s\u0131n\u0131rlay\u0131c\u0131 kutusu (bounding box) ile temsil edilmi\u015ftir. Bir karedeki ge\u00e7erli kontur say\u0131s\u0131, o kareye ait yaya yo\u011funlu\u011fu \u00f6l\u00e7\u00fct\u00fc olarak kullan\u0131lm\u0131\u015ft\u0131r."),
      img("fig_seg_triptych.png", 560, 140),
      caption("\u015eekil 2. Segmentasyon a\u015famalar\u0131 (soldan sa\u011fa): orijinal kare, ikili \u00f6n plan maskesi ve tespit edilen yayalar\u0131n s\u0131n\u0131rlay\u0131c\u0131 kutularla i\u015faretlenmesi (MOG2, kare 300)."),

      h2("3.5. B\u00f6lgesel Doluluk Analizi"),
      p("Yaln\u0131zca toplam yaya say\u0131s\u0131 yerine kalabal\u0131\u011f\u0131n mekansal da\u011f\u0131l\u0131m\u0131n\u0131 da yakalamak amac\u0131yla, her kare 3x3'l\u00fck dokuz e\u015fit b\u00f6lgeye ayr\u0131lm\u0131\u015ft\u0131r. Her b\u00f6lge i\u00e7in \u00f6n plan piksellerinin oran\u0131 (doluluk oran\u0131) hesaplanm\u0131\u015f ve t\u00fcm video boyunca biriktirilerek ortalama b\u00f6lgesel doluluk haritas\u0131 elde edilmi\u015ftir. Bu yakla\u015f\u0131m, sistemin yaln\u0131zca \u201cka\u00e7 ki\u015fi var\u201d sorusunu de\u011fil, \u201cnerede yo\u011funla\u015f\u0131yor\u201d sorusunu da yan\u0131tlamas\u0131n\u0131 sa\u011flamaktad\u0131r."),

      h2("3.6. Karar Destek Sistemi Tasar\u0131m\u0131"),
      p("Karar mekanizmas\u0131, kare ba\u015f\u0131na tespit edilen yaya say\u0131s\u0131n\u0131 \u00fc\u00e7 risk seviyesine e\u015fleyen kural tabanl\u0131 bir yap\u0131d\u0131r: G\u00fcvenli, Uyar\u0131 ve Kritik. E\u015fik de\u011ferleri, sahnenin g\u00f6zlemlenen istatistiksel da\u011f\u0131l\u0131m\u0131na (ortalama yakla\u015f\u0131k 5, maksimum 9) g\u00f6re kalibre edilmi\u015ftir. Sistemin en \u00f6nemli tasar\u0131m \u00f6zelli\u011fi, durum ge\u00e7i\u015flerinde histerezis (\u00e7ift e\u015fik) kullan\u0131lmas\u0131d\u0131r. Bir \u00fcst seviyeye ge\u00e7i\u015f i\u00e7in gereken e\u015fik (\u00f6rne\u011fin Uyar\u0131 i\u00e7in 5), alt seviyeye d\u00f6n\u00fc\u015f e\u015fi\u011finden (3) y\u00fcksek tutulmu\u015f; bu iki e\u015fik aras\u0131nda bir \u00f6l\u00fc bant (deadband) olu\u015fturulmu\u015ftur. \u00d6rne\u011fin yaya say\u0131s\u0131 4 oldu\u011funda sistem mevcut durumunu korur. B\u00f6ylece say\u0131m\u0131n e\u015fik etraf\u0131nda dalgalanmas\u0131 durumunda sistemin s\u00fcrekli durum de\u011fi\u015ftirmesi (titre\u015fim) engellenmekte ve kararl\u0131, g\u00fcvenilir uyar\u0131lar \u00fcretilmektedir."),
      new Table({
        width: { size: 9072, type: WidthType.DXA }, columnWidths: [2200, 2200, 2336, 2336],
        rows: [
          new TableRow({ children: [
            cell("Risk Seviyesi", 2200, { head: true }), cell("Ge\u00e7i\u015f (a\u00e7ma) e\u015fi\u011fi", 2200, { head: true, center: true }),
            cell("D\u00f6n\u00fc\u015f (kapama) e\u015fi\u011fi", 2336, { head: true, center: true }), cell("Anlam\u0131", 2336, { head: true }) ] }),
          new TableRow({ children: [ cell("G\u00fcvenli", 2200), cell("< 5", 2200, { center: true }), cell("\u2014", 2336, { center: true }), cell("Normal yo\u011funluk", 2336) ] }),
          new TableRow({ children: [ cell("Uyar\u0131", 2200), cell("\u2265 5", 2200, { center: true }), cell("\u2264 3", 2336, { center: true }), cell("Artan yo\u011funluk", 2336) ] }),
          new TableRow({ children: [ cell("Kritik", 2200), cell("\u2265 7", 2200, { center: true }), cell("\u2264 5", 2336, { center: true }), cell("A\u015f\u0131r\u0131 kalabal\u0131k", 2336) ] }),
        ]
      }),
      caption("Tablo 1. Histerezisli \u00fc\u00e7 seviyeli risk karar kurallar\u0131."),

      h2("3.7. Performans De\u011ferlendirme Y\u00f6ntemi"),
      p("Sistemin performans\u0131; i\u015fleme h\u0131z\u0131 (saniyedeki kare say\u0131s\u0131, FPS), ortalama ve maksimum tespit edilen yaya say\u0131s\u0131, toplam tespit say\u0131s\u0131 ve risk seviyelerinin zamansal da\u011f\u0131l\u0131m\u0131 metrikleriyle de\u011ferlendirilmi\u015ftir. MOG2 ve KNN y\u00f6ntemleri ayn\u0131 deney d\u00fczeneminde, ayn\u0131 parametrelerle \u00e7al\u0131\u015ft\u0131r\u0131larak kar\u015f\u0131la\u015ft\u0131r\u0131lm\u0131\u015ft\u0131r. T\u00fcm deneyler ayn\u0131 hesaplama ortam\u0131nda ger\u00e7ekle\u015ftirilmi\u015ftir."),

      h2("3.8. Karar Algoritmas\u0131"),
      p("Histerezisli karar mekanizmas\u0131n\u0131n \u00e7al\u0131\u015fma mant\u0131\u011f\u0131, a\u015fa\u011f\u0131daki sahte kod (pseudocode) ile \u00f6zetlenebilir. Algoritma, her kare i\u00e7in tespit edilen yaya say\u0131s\u0131 n de\u011ferini al\u0131r ve sistemin mevcut durumunu g\u00fcncelleyerek bir risk seviyesi d\u00f6nd\u00fcr\u00fcr."),
      new Paragraph({ shading: { fill: "F2F2F2", type: ShadingType.CLEAR }, spacing: { before: 80, after: 200 }, border: { left: { style: BorderStyle.SINGLE, size: 12, color: "9E9E9E", space: 8 } },
        children: [ new TextRun({ font: "Courier New", size: 19, text:
          "durum \u2190 \"G\u00fcvenli\"\nher kare i\u00e7in:\n  n \u2190 tespit_edilen_yaya_say\u0131s\u0131\n  e\u011fer durum = \"G\u00fcvenli\" ve n \u2265 5 ise:  durum \u2190 \"Uyar\u0131\"\n  e\u011fer durum = \"Uyar\u0131\"   ve n \u2265 7 ise:  durum \u2190 \"Kritik\"\n  e\u011fer durum = \"Kritik\"  ve n \u2264 5 ise:  durum \u2190 \"Uyar\u0131\"\n  e\u011fer durum = \"Uyar\u0131\"   ve n \u2264 3 ise:  durum \u2190 \"G\u00fcvenli\"\n  d\u00f6nd\u00fcr durum" }) ] }),
      p("Bu yap\u0131da yukar\u0131 ge\u00e7i\u015f e\u015fikleri ile a\u015fa\u011f\u0131 d\u00f6n\u00fc\u015f e\u015fiklerinin farkl\u0131 tutulmas\u0131, e\u015fik s\u0131n\u0131r\u0131nda meydana gelebilecek h\u0131zl\u0131 durum de\u011fi\u015fimlerini engeller. Uyar\u0131 seviyesi i\u00e7in 4, Kritik seviyesi i\u00e7in 6 de\u011ferleri \u00f6l\u00fc bant (deadband) olu\u015fturur; bu de\u011ferlerde sistem mevcut durumunu korur. \u00d6rne\u011fin yaya say\u0131s\u0131 4 ile 5 aras\u0131nda dalgalansa bile, sistem Uyar\u0131 durumundan G\u00fcvenli durumuna ancak say\u0131 3'e veya alt\u0131na d\u00fc\u015ft\u00fc\u011f\u00fcnde geri d\u00f6ner."),

      h2("3.9. Uygulama Ortam\u0131"),
      p("Sistem, Python programlama dili ve OpenCV bilgisayarl\u0131 g\u00f6r\u00fc k\u00fct\u00fcphanesi [12] kullan\u0131larak ger\u00e7ekle\u015ftirilmi\u015ftir. Say\u0131sal i\u015flemler i\u00e7in NumPy, g\u00f6rselle\u015ftirme i\u00e7in Matplotlib k\u00fct\u00fcphaneleri kullan\u0131lm\u0131\u015ft\u0131r. Sistemin t\u00fcm parametreleri Tablo 2'de \u00f6zetlenmi\u015ftir. Parametreler, sahnenin \u00e7\u00f6z\u00fcn\u00fcrl\u00fc\u011f\u00fc ve yaya boyutlar\u0131 dikkate al\u0131narak deneysel olarak belirlenmi\u015ftir."),
      new Table({
        width: { size: 9072, type: WidthType.DXA }, columnWidths: [3600, 2400, 3072],
        rows: [
          new TableRow({ children: [ cell("Parametre", 3600, { head: true }), cell("De\u011fer", 2400, { head: true, center: true }), cell("A\u00e7\u0131klama", 3072, { head: true }) ] }),
          new TableRow({ children: [ cell("Ge\u00e7mi\u015f penceresi (history)", 3600), cell("300 kare", 2400, { center: true }), cell("Arka plan modeli ge\u00e7mi\u015fi", 3072) ] }),
          new TableRow({ children: [ cell("MOG2 varyans e\u015fi\u011fi", 3600), cell("25", 2400, { center: true }), cell("\u00d6n plan duyarl\u0131l\u0131\u011f\u0131", 3072) ] }),
          new TableRow({ children: [ cell("KNN mesafe e\u015fi\u011fi", 3600), cell("400", 2400, { center: true }), cell("\u00d6n plan duyarl\u0131l\u0131\u011f\u0131", 3072) ] }),
          new TableRow({ children: [ cell("G\u00f6lge tespiti", 3600), cell("Etkin", 2400, { center: true }), cell("G\u00f6lgeler elenir", 3072) ] }),
          new TableRow({ children: [ cell("Gauss \u00e7ekirde\u011fi", 3600), cell("5x5", 2400, { center: true }), cell("G\u00fcr\u00fclt\u00fc azaltma", 3072) ] }),
          new TableRow({ children: [ cell("Minimum kontur alan\u0131", 3600), cell("350 piksel", 2400, { center: true }), cell("G\u00fcr\u00fclt\u00fc eleme", 3072) ] }),
          new TableRow({ children: [ cell("Izgara boyutu", 3600), cell("3 x 3", 2400, { center: true }), cell("B\u00f6lgesel analiz", 3072) ] }),
        ]
      }),
      caption("Tablo 2. Sistemde kullan\u0131lan deneysel parametreler."),

      // ---- 4. BULGULAR ----
      h1("4. Bulgular"),
      p("Bu b\u00f6l\u00fcmde, \u00f6nerilen sistemin 795 kareli video \u00fczerindeki deneysel sonu\u00e7lar\u0131 sunulmaktad\u0131r. Tablo 3, iki segmentasyon y\u00f6nteminin temel performans metriklerini kar\u015f\u0131la\u015ft\u0131rmaktad\u0131r."),
      new Table({
        width: { size: 9072, type: WidthType.DXA }, columnWidths: [3072, 3000, 3000],
        rows: [
          new TableRow({ children: [ cell("Metrik", 3072, { head: true }), cell("MOG2", 3000, { head: true, center: true }), cell("KNN", 3000, { head: true, center: true }) ] }),
          new TableRow({ children: [ cell("\u0130\u015fleme h\u0131z\u0131 (FPS, 5 \u00e7al\u0131\u015fma ort.)", 3072), cell("63,4 \u00b1 1,3", 3000, { center: true }), cell("83,2 \u00b1 0,8", 3000, { center: true }) ] }),
          new TableRow({ children: [ cell("Ortalama yaya say\u0131s\u0131", 3072), cell("5,04", 3000, { center: true }), cell("5,17", 3000, { center: true }) ] }),
          new TableRow({ children: [ cell("Maksimum yaya say\u0131s\u0131", 3072), cell("9", 3000, { center: true }), cell("9", 3000, { center: true }) ] }),
          new TableRow({ children: [ cell("Toplam tespit", 3072), cell("4010", 3000, { center: true }), cell("4111", 3000, { center: true }) ] }),
          new TableRow({ children: [ cell("Uyar\u0131+Kritik zaman oran\u0131 (%)", 3072), cell("72,1", 3000, { center: true }), cell("77,0", 3000, { center: true }) ] }),
          new TableRow({ children: [ cell("Kritik zaman oran\u0131 (%)", 3072), cell("33,3", 3000, { center: true }), cell("37,6", 3000, { center: true }) ] }),
          new TableRow({ children: [ cell("Durum de\u011fi\u015fimi (histerezisli)", 3072), cell("47", 3000, { center: true }), cell("58", 3000, { center: true }) ] }),
          new TableRow({ children: [ cell("Durum de\u011fi\u015fimi (tek e\u015fik)", 3072), cell("153", 3000, { center: true }), cell("149", 3000, { center: true }) ] }),
          new TableRow({ children: [ cell("Titre\u015fim azalmas\u0131 (%)", 3072), cell("69,3", 3000, { center: true }), cell("61,1", 3000, { center: true }) ] }),
        ]
      }),
      caption("Tablo 3. MOG2 ve KNN segmentasyon y\u00f6ntemlerinin performans kar\u015f\u0131la\u015ft\u0131rmas\u0131."),
      p("Tablo 3'te g\u00f6r\u00fcld\u00fc\u011f\u00fc \u00fczere, her iki y\u00f6ntem de kayna\u011f\u0131n 10 kare/saniyelik h\u0131z\u0131n\u0131n \u00e7ok \u00fczerinde, ger\u00e7ek zamanl\u0131 i\u015fleme h\u0131z\u0131na ula\u015fmaktad\u0131r (MOG2 i\u00e7in 63,4, KNN i\u00e7in 83,2 FPS). Mutlak h\u0131z de\u011ferleri \u00e7al\u0131\u015ft\u0131rma ortam\u0131n\u0131n y\u00fck\u00fcne ba\u011fl\u0131 olarak de\u011fi\u015febildi\u011finden, iki y\u00f6ntem aras\u0131ndaki h\u0131z fark\u0131 ay\u0131rt edici bir \u00f6l\u00e7\u00fct olarak de\u011ferlendirilmemi\u015ftir; \u00f6nemli olan, her ikisinin de ger\u00e7ek zamanl\u0131 gereksinimi rahatl\u0131kla kar\u015f\u0131lamas\u0131d\u0131r. Buna kar\u015f\u0131n tespit duyarl\u0131l\u0131\u011f\u0131 alan\u0131nda tutarl\u0131 bir fark g\u00f6zlenmi\u015ftir: KNN y\u00f6ntemi, biraz daha fazla \u00f6n plan b\u00f6lgesi i\u015faretledi\u011finden ortalama yaya say\u0131s\u0131 (5,17) ve toplam tespit say\u0131s\u0131 (4111) bak\u0131m\u0131ndan MOG2'den (5,04 ve 4010) y\u00fcksektir. Bu durum, KNN'nin g\u00fcr\u00fclt\u00fcye kar\u015f\u0131 g\u00f6reli olarak daha duyarl\u0131 oldu\u011funu g\u00f6stermektedir."),
      p("Histerezisli karar mekanizmas\u0131n\u0131n katk\u0131s\u0131 nicel olarak de\u011ferlendirilmi\u015ftir. Ayn\u0131 say\u0131m dizisi tek e\u015fikli (histerezissiz) bir s\u0131n\u0131fland\u0131r\u0131c\u0131ya verildi\u011finde MOG2 i\u00e7in 153, KNN i\u00e7in 149 durum de\u011fi\u015fimi olu\u015fmaktad\u0131r. \u00d6nerilen histerezisli yap\u0131 ise bu say\u0131y\u0131 s\u0131ras\u0131yla 47 ve 58'e d\u00fc\u015f\u00fcrm\u00fc\u015f; b\u00f6ylece durum titre\u015fimini MOG2'de %69,3, KNN'de %61,1 oran\u0131nda azaltm\u0131\u015ft\u0131r. Bu sonu\u00e7, histerezisin pratikteki temel katk\u0131s\u0131n\u0131 a\u00e7\u0131k\u00e7a ortaya koymaktad\u0131r."),
      img("fig_method_compare.png", 480, 192),
      caption("\u015eekil 3. \u0130\u015fleme h\u0131z\u0131 (FPS) ve ortalama yaya say\u0131s\u0131 bak\u0131m\u0131ndan y\u00f6ntem kar\u015f\u0131la\u015ft\u0131rmas\u0131."),
      p("\u015eekil 4, kare baz\u0131nda tespit edilen yaya say\u0131s\u0131n\u0131 ve buna ba\u011fl\u0131 risk durumlar\u0131n\u0131 zamansal olarak g\u00f6stermektedir. Arka plandaki renkli bantlar, histerezisli karar mekanizmas\u0131n\u0131n \u00fcretti\u011fi risk seviyelerini temsil etmektedir. G\u00f6r\u00fcld\u00fc\u011f\u00fc \u00fczere yaya say\u0131s\u0131 sahne boyunca dalgalanmakta, ancak histerezis sayesinde risk durumu kararl\u0131 ge\u00e7i\u015fler sergilemektedir."),
      img("fig_timeseries.png", 540, 216),
      caption("\u015eekil 4. Kare baz\u0131nda yaya say\u0131s\u0131 ve histerezisli karar mekanizmas\u0131n\u0131n \u00fcretti\u011fi risk durumlar\u0131."),
      p("\u015eekil 5, kareyi olu\u015fturan 3x3 b\u00f6lgenin ortalama doluluk oranlar\u0131n\u0131 \u0131s\u0131 haritas\u0131 olarak sunmaktad\u0131r. En y\u00fcksek doluluk, orta-alt ve orta-sa\u011f b\u00f6lgelerde g\u00f6zlenmektedir; bu, yaya hareketinin sahnenin belirli bir koridorunda yo\u011funla\u015ft\u0131\u011f\u0131n\u0131 ortaya koymaktad\u0131r. B\u00f6lgesel analiz, toplam say\u0131m\u0131n gizledi\u011fi mekansal bilgiyi a\u00e7\u0131\u011fa \u00e7\u0131karmas\u0131 a\u00e7\u0131s\u0131ndan de\u011ferlidir."),
      img("fig_zone_heatmap.png", 320, 290),
      caption("\u015eekil 5. T\u00fcm video boyunca hesaplanan ortalama b\u00f6lgesel doluluk \u0131s\u0131 haritas\u0131 (MOG2)."),
      p("\u015eekil 6, iki y\u00f6ntemin \u00fcretti\u011fi risk seviyelerinin zamansal y\u00fczde da\u011f\u0131l\u0131m\u0131n\u0131 g\u00f6stermektedir. KNN y\u00f6ntemi, daha y\u00fcksek tespit e\u011filimi nedeniyle Kritik durumda biraz daha fazla zaman ge\u00e7irmektedir (%37,6'ya kar\u015f\u0131 %33,3). Kritik durumda ge\u00e7irilen s\u00fcrenin, say\u0131m\u0131n e\u015fi\u011fi a\u015ft\u0131\u011f\u0131 kare oran\u0131ndan y\u00fcksek olmas\u0131, histerezisin yap\u0131\u015fkan durum davran\u0131\u015f\u0131ndan kaynaklan\u0131r: sistem kritik seviyeye \u00e7\u0131kt\u0131ktan sonra yo\u011funluk net bi\u00e7imde azalana kadar bu seviyede kal\u0131r. Bu, g\u00fcvenlik a\u00e7\u0131s\u0131ndan temkinli bir tasar\u0131m tercihidir."),
      img("fig_risk_dist.png", 460, 200),
      caption("\u015eekil 6. MOG2 ve KNN y\u00f6ntemleri i\u00e7in risk seviyelerinin zamansal da\u011f\u0131l\u0131m\u0131."),
      p("Son olarak, iki y\u00f6ntemin \u00fcretti\u011fi \u00f6n plan maskeleri niteliksel olarak kar\u015f\u0131la\u015ft\u0131r\u0131lm\u0131\u015ft\u0131r (\u015eekil 7). MOG2 maskesi (solda) daha kompakt ve g\u00fcr\u00fclt\u00fcs\u00fcz b\u00f6lgeler \u00fcretirken, KNN maskesi (sa\u011fda) yaya b\u00f6lgelerini biraz daha geni\u015f i\u015faretlemekte, ancak buna ba\u011fl\u0131 olarak az miktarda fazladan g\u00fcr\u00fclt\u00fc i\u00e7erebilmektedir. Bu niteliksel g\u00f6zlem, Tablo 3'teki KNN'nin daha y\u00fcksek toplam tespit say\u0131s\u0131 bulgusuyla tutarl\u0131d\u0131r."),
      img("fig_mask_compare.png", 480, 180),
      caption("\u015eekil 7. Ayn\u0131 kare i\u00e7in MOG2 (sol) ve KNN (sa\u011f) \u00f6n plan maskelerinin niteliksel kar\u015f\u0131la\u015ft\u0131r\u0131lmas\u0131 (kare 300)."),

      // ---- 5. TARTISMA ----
      h1("5. Tart\u0131\u015fma"),
      h2("5.1. Y\u00f6ntemlerin Kar\u015f\u0131la\u015ft\u0131rmal\u0131 De\u011ferlendirilmesi"),
      p("Deneysel bulgular, klasik arka plan \u00e7\u0131kar\u0131m\u0131 y\u00f6ntemlerinin, e\u011fitim verisi gerektirmeden ger\u00e7ek zamanl\u0131 yaya yo\u011funlu\u011fu izlemesi i\u00e7in elveri\u015fli oldu\u011funu g\u00f6stermektedir. Her iki y\u00f6ntem de kaynak videonun 10 FPS'lik h\u0131z\u0131n\u0131n \u00e7ok \u00fczerinde (60 FPS'in \u00fczerinde) i\u015fleme h\u0131z\u0131na ula\u015fm\u0131\u015ft\u0131r; bu, sistemin g\u00f6m\u00fcl\u00fc veya kenar (edge) cihazlarda dahi ger\u00e7ek zamanl\u0131 \u00e7al\u0131\u015fabilece\u011fine i\u015faret etmektedir. Mutlak FPS de\u011ferleri \u00e7al\u0131\u015ft\u0131rma ortam\u0131n\u0131n an\u0131k y\u00fck\u00fcne ba\u011fl\u0131 oldu\u011fundan, MOG2 ile KNN aras\u0131ndaki h\u0131z fark\u0131 g\u00fcvenilir bir ay\u0131rt edici \u00f6l\u00e7\u00fct olarak kullan\u0131lmam\u0131\u015ft\u0131r. As\u0131l fark tespit duyarl\u0131l\u0131\u011f\u0131ndad\u0131r: KNN biraz daha duyarl\u0131 (ve dolay\u0131s\u0131yla biraz daha g\u00fcr\u00fclt\u00fcye a\u00e7\u0131k), MOG2 ise biraz daha temiz \u00e7\u0131kt\u0131 \u00fcretmektedir. Bu nedenle y\u00f6ntem se\u00e7imi, uygulaman\u0131n yanl\u0131\u015f alarm tolerans\u0131na ba\u011fl\u0131 olarak yap\u0131lmal\u0131d\u0131r."),
      h2("5.2. Karar Mekanizmas\u0131n\u0131n Katk\u0131s\u0131"),
      p("Histerezis tabanl\u0131 karar mekanizmas\u0131, tek e\u015fikli sistemlerde s\u0131k\u00e7a g\u00f6r\u00fclen durum titre\u015fimi sorununu ba\u015far\u0131yla \u00f6nlemi\u015ftir. Tek e\u015fikli bir sistemde, yaya say\u0131s\u0131 e\u015fik de\u011feri etraf\u0131nda dalgaland\u0131\u011f\u0131nda risk durumu kareler aras\u0131nda s\u00fcrekli de\u011fi\u015fir; bu da hem g\u00f6rsel uyar\u0131 panellerinde rahats\u0131z edici bir titre\u015fim yarat\u0131r hem de operat\u00f6r\u00fcn sisteme g\u00fcvenini azalt\u0131r. \u00c7ift e\u015fik kullan\u0131m\u0131, bu sorunu d\u00fc\u015f\u00fck hesaplama maliyetiyle \u00e7\u00f6zmektedir. Nicel olarak, \u00f6nerilen histerezisli yap\u0131 durum de\u011fi\u015fim say\u0131s\u0131n\u0131 tek e\u015fikli temele k\u0131yasla MOG2'de %69,3, KNN'de %61,1 oran\u0131nda azaltm\u0131\u015ft\u0131r; bu, mekanizman\u0131n etkinli\u011finin somut bir kan\u0131t\u0131d\u0131r. B\u00f6lgesel doluluk analizi ise, kalabal\u0131\u011f\u0131n yaln\u0131zca miktar\u0131n\u0131 de\u011fil konumunu da belirleyerek hedefli m\u00fcdahale (\u00f6rne\u011fin belirli bir \u00e7\u0131k\u0131\u015f\u0131n y\u00f6nlendirilmesi veya bir koridorun ge\u00e7ici olarak kapat\u0131lmas\u0131) imkan\u0131 sunmaktad\u0131r."),
      h2("5.3. S\u0131n\u0131rl\u0131l\u0131klar"),
      p("\u00c7al\u0131\u015fman\u0131n baz\u0131 s\u0131n\u0131rl\u0131l\u0131klar\u0131 bulunmaktad\u0131r. Arka plan \u00e7\u0131kar\u0131m\u0131 y\u00f6ntemleri, birbirine yak\u0131n veya \u00f6rt\u00fc\u015fen (occlusion) yayalar\u0131 tek bir kontur olarak alg\u0131layabilmekte, bu da yo\u011fun kalabal\u0131klarda say\u0131m\u0131 oldu\u011fundan az g\u00f6sterebilmektedir. Bu durum, kontur tabanl\u0131 say\u0131m\u0131n temel bir k\u0131s\u0131t\u0131d\u0131r ve yo\u011funluk artt\u0131k\u00e7a hata oran\u0131 y\u00fckselir. Ayr\u0131ca y\u00f6ntem, sabit kamera ve g\u00f6reli kararl\u0131 ayd\u0131nlatma varsay\u0131m\u0131na dayanmaktad\u0131r; ani \u0131\u015f\u0131k de\u011fi\u015fimleri, g\u00f6lgeler veya kamera hareketi performans\u0131 d\u00fc\u015f\u00fcrebilir. Son olarak, e\u015fik de\u011ferleri belirli bir sahnenin istatisti\u011fine g\u00f6re kalibre edildi\u011finden, farkl\u0131 bir kamera veya alan i\u00e7in yeniden kalibrasyon gerekebilir. Bu s\u0131n\u0131rl\u0131l\u0131klar, gelecekte derin \u00f6\u011frenme tabanl\u0131 yo\u011funluk kestirimi y\u00f6ntemleriyle [11] hibrit bir yakla\u015f\u0131m geli\u015ftirilerek a\u015f\u0131labilir."),

      // ---- 6. SONUC ----
      h1("6. Sonu\u00e7"),
      p("Bu \u00e7al\u0131\u015fmada, sabit kamera g\u00f6r\u00fcnt\u00fcs\u00fc \u00fczerinde \u00e7al\u0131\u015fan, arka plan \u00e7\u0131kar\u0131m\u0131 temelli bir yaya yo\u011funlu\u011fu karar destek sistemi tasarlanm\u0131\u015f ve de\u011ferlendirilmi\u015ftir. Sistem; \u00f6n i\u015fleme, MOG2/KNN segmentasyonu, morfolojik \u00f6zellik \u00e7\u0131kar\u0131m\u0131, 3x3 b\u00f6lgesel doluluk analizi ve histerezisli \u00fc\u00e7 seviyeli risk karar mekanizmas\u0131ndan olu\u015fan b\u00fct\u00fcnc\u00fcl bir boru hatt\u0131 olarak ger\u00e7ekle\u015ftirilmi\u015ftir."),
      p("795 kareli ger\u00e7ek bir g\u00f6zetleme videosu \u00fczerinde yap\u0131lan deneyler, sistemin ger\u00e7ek zamanl\u0131 h\u0131zda (60 FPS'in \u00fczerinde) \u00e7al\u0131\u015ft\u0131\u011f\u0131n\u0131, anlaml\u0131 yaya tespitleri \u00fcretti\u011fini ve kararl\u0131 risk s\u0131n\u0131fland\u0131rmas\u0131 sa\u011flad\u0131\u011f\u0131n\u0131 g\u00f6stermi\u015ftir. Histerezisli karar yap\u0131s\u0131, durum titre\u015fimini tek e\u015fikli bir temele k\u0131yasla %60-70 oran\u0131nda azaltm\u0131\u015ft\u0131r. \u0130ki segmentasyon y\u00f6nteminin kar\u015f\u0131la\u015ft\u0131r\u0131lmas\u0131, tespit duyarl\u0131l\u0131\u011f\u0131 a\u00e7\u0131s\u0131ndan tutarl\u0131 bir fark ortaya koymu\u015ftur. \u00d6nerilen histerezisli karar yap\u0131s\u0131 ve b\u00f6lgesel analiz, sistemi basit bir say\u0131m arac\u0131ndan i\u015flevsel bir karar destek sistemine d\u00f6n\u00fc\u015ft\u00fcren temel teknik katk\u0131lard\u0131r."),
      p("Gelecek \u00e7al\u0131\u015fmalarda, derin \u00f6\u011frenme tabanl\u0131 yo\u011funluk kestirimi ile klasik segmentasyonun birle\u015ftirildi\u011fi hibrit modeller, \u00e7oklu kamera f\u00fczyonu ve \u00f6rt\u00fc\u015fen yayalar\u0131 ay\u0131rt edebilen izleme (tracking) bile\u015fenlerinin eklenmesi planlanmaktad\u0131r."),

      // ---- KAYNAKCA ----
      h1("Kaynak\u00e7a"),
      refItem("Stauffer, C. ve Grimson, W. E. L. (1999). Adaptive background mixture models for real-time tracking. IEEE Conference on Computer Vision and Pattern Recognition (CVPR), 246-252."),
      refItem("KaewTraKulPong, P. ve Bowden, R. (2002). An improved adaptive background mixture model for real-time tracking with shadow detection. Video-Based Surveillance Systems, 135-144."),
      refItem("Zivkovic, Z. (2004). Improved adaptive Gaussian mixture model for background subtraction. Proceedings of the 17th International Conference on Pattern Recognition (ICPR), 2, 28-31."),
      refItem("Zivkovic, Z. ve van der Heijden, F. (2006). Efficient adaptive density estimation per image pixel for the task of background subtraction. Pattern Recognition Letters, 27(7), 773-780."),
      refItem("Piccardi, M. (2004). Background subtraction techniques: a review. IEEE International Conference on Systems, Man and Cybernetics, 4, 3099-3104."),
      refItem("Bouwmans, T. (2014). Traditional and recent approaches in background modeling for foreground detection: An overview. Computer Science Review, 11-12, 31-66."),
      refItem("Zhan, B., Monekosso, D. N., Remagnino, P., Velastin, S. A. ve Xu, L.-Q. (2008). Crowd analysis: a survey. Machine Vision and Applications, 19(5-6), 345-357."),
      refItem("Li, T., Chang, H., Wang, M., Ni, B., Hong, R. ve Yan, S. (2015). Crowded scene analysis: A survey. IEEE Transactions on Circuits and Systems for Video Technology, 25(3), 367-386."),
      refItem("Ryan, D., Denman, S., Fookes, C. ve Sridharan, S. (2009). Crowd counting using multiple local features. Digital Image Computing: Techniques and Applications (DICTA), 81-88."),
      refItem("Saleh, S. A. M., Suandi, S. A. ve Ibrahim, H. (2015). Recent survey on crowd density estimation and counting for visual surveillance. Engineering Applications of Artificial Intelligence, 41, 103-114."),
      refItem("Sindagi, V. A. ve Patel, V. M. (2018). A survey of recent advances in CNN-based single image crowd counting and density estimation. Pattern Recognition Letters, 107, 3-16."),
      refItem("Bradski, G. (2000). The OpenCV Library. Dr. Dobb's Journal of Software Tools, 25(11), 120-125."),
    ]
  }]
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync("makale.docx", buf);
  console.log("makale.docx yazildi");
});
