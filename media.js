/* ==========================================================================
   ملف الميديا — الصور اللي بتظهر في صفحة «حكايتهم».
   MEDIA FILE — edit this file to add, remove or reorder photos.

   كل عنصر:
     group       "before" (قبل الحرب) أو "after" (أثناء الحرب)
     type        "image" أو "video"
     src         المسار، مثال: "assets/media/park.jpg"
     caption     سطر بيوصف اللي في الصورة والتاريخ لو معروف (من غير أرقام صادمة)
     credit      الحقوق: مين صوّرها · المصدر · الرخصة. إلزامي.
     credit_url  لينك صفحة المصدر (اختياري، بيتحوّل لرابط في سطر الحقوق)
     w / h       مقاس الصورة بالبكسل، عشان الصفحة تحجز مكانها قبل ما تحمّل
     poster      (للفيديو بس) صورة الغلاف

   كل الصور من ويكيميديا كومنز برخص حرة (CC BY و CC BY-SA)، والحقوق مكتوبة
   تحت كل صورة. مفيش صور من مواقع الأخبار، ومفيش صور مولّدة بالذكاء الاصطناعي،
   ومفيش صور لجثث أو مصابين أو أطفال موتى.
   ========================================================================== */

window.MEDIA = [
  /* ---------- قبل الحرب ---------- */
  {
    group: "before",
    type: "image",
    src: "assets/media/park.jpg",
    w: 1000,
    h: 750,
    caption: "منتزه بلدية غزة.",
    credit: "تصوير: Manar al Zraiy · ويكيميديا كومنز · CC BY-SA 3.0",
    credit_url: "https://commons.wikimedia.org/wiki/File:(%D9%85%D9%86%D8%AA%D8%B2%D9%87_(%D8%A8%D9%84%D8%AF%D9%8A%D8%A9_%D8%BA%D8%B2%D8%A9.jpg"
  },
  {
    group: "before",
    type: "image",
    src: "assets/media/market.jpg",
    w: 1280,
    h: 960,
    caption: "سوق خضار في غزة، أبريل 2011.",
    credit: "تصوير: Mujaddara · ويكيميديا كومنز · CC BY-SA 3.0",
    credit_url: "https://commons.wikimedia.org/wiki/File:Gaza_by_Mujaddara_-_panoramio_(1523).jpg"
  },
  {
    group: "before",
    type: "image",
    src: "assets/media/fish-market.jpg",
    w: 1100,
    h: 825,
    caption: "سوق السمك في الشاطئ.",
    credit: "تصوير: Mujaddara · ويكيميديا كومنز · CC BY-SA 3.0",
    credit_url: "https://commons.wikimedia.org/wiki/File:Shati_fish_market_-_panoramio.jpg"
  },
  {
    group: "before",
    type: "image",
    src: "assets/media/port.jpg",
    w: 1280,
    h: 765,
    caption: "صيادين في ميناء غزة.",
    credit: "تصوير: Odai wahidi · ويكيميديا كومنز · CC BY-SA 4.0",
    credit_url: "https://commons.wikimedia.org/wiki/File:Gazaport.jpg"
  },
  {
    group: "before",
    type: "image",
    src: "assets/media/daycare.jpg",
    w: 1280,
    h: 853,
    caption: "حضانة أطفال في قطاع غزة، أبريل 2009.",
    credit: "تصوير: Marius Arnesen · ويكيميديا كومنز · CC BY-SA 3.0",
    credit_url: "https://commons.wikimedia.org/wiki/File:Day_care_centre_gaza_strip_april_2009.jpg"
  },

  /* ---------- أثناء الحرب ---------- */
  {
    group: "after",
    type: "image",
    src: "assets/media/war-tent-home.jpg",
    w: 1280,
    h: 720,
    caption: "خيمة نصبها صاحب البيت جنب بيته المهدوم، يناير 2025.",
    credit: "تصوير: Jaber Jehad Badwan · ويكيميديا كومنز · CC BY-SA 4.0",
    credit_url: "https://commons.wikimedia.org/wiki/File:A_tent_set_up_by_the_homeowner_among_the_rubble_of_his_house_after_an_Israeli_airstrike_in_Gaza_war.jpg"
  },
  {
    group: "after",
    type: "image",
    src: "assets/media/war-street.jpg",
    w: 1280,
    h: 960,
    caption: "شارع الجلاء في غزة، فبراير 2025.",
    credit: "تصوير: Hla.bashbash · ويكيميديا كومنز · CC BY 4.0",
    credit_url: "https://commons.wikimedia.org/wiki/File:Al-Jalaa_street_in_Gaza_during_war_23-25.jpg"
  },
  {
    group: "after",
    type: "image",
    src: "assets/media/war-mosque.jpg",
    w: 1280,
    h: 720,
    caption: "جامع مهدوم في جباليا، فبراير 2025.",
    credit: "تصوير: Jaber Jehad Badwan · ويكيميديا كومنز · CC BY-SA 4.0",
    credit_url: "https://commons.wikimedia.org/wiki/File:A_mosque_destroyed_in_the_Jabalia_area_of_the_Gaza_Strip_(cropped).jpg"
  },
  {
    group: "after",
    type: "image",
    src: "assets/media/war-child-food.jpg",
    w: 720,
    h: 1280,
    caption: "طفل شايل أكل لعيلته، يناير 2025.",
    credit: "تصوير: Jaber Jehad Badwan · ويكيميديا كومنز · CC BY-SA 4.0",
    credit_url: "https://commons.wikimedia.org/wiki/File:A_Gazan_child_carrying_food_for_his_family_during_the_Gaza_war_23-25.jpg"
  },
  {
    group: "after",
    type: "image",
    src: "assets/media/war-pharmacy.jpg",
    w: 720,
    h: 1280,
    caption: "صيدلية في خيمة.",
    credit: "تصوير: Jaber Jehad Badwan · ويكيميديا كومنز · CC BY-SA 4.0",
    credit_url: "https://commons.wikimedia.org/wiki/File:A_pharmacy_made_from_a_tent_during_the_Gaza_war_23-25.jpg"
  },
  {
    group: "after",
    type: "image",
    src: "assets/media/war-hospital.jpg",
    w: 1280,
    h: 720,
    caption: "مستشفى الشفاء بعد القصف، فبراير 2025.",
    credit: "تصوير: Jaber Jehad Badwan · ويكيميديا كومنز · CC BY-SA 4.0",
    credit_url: "https://commons.wikimedia.org/wiki/File:Al-Shifa_Hospital_in_Gaza_after_Gaza_war_23-25.jpg"
  }
];
