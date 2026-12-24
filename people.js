/* ==========================================================================
   ملف البيانات — كل الأسماء والأرقام بتتغيّر من هنا وبس.
   DATA FILE — this is the only file you need to edit to change the list.

   كل عنصر = شخص واحد. الحقول:
     name      الاسم اللي هيظهر على الكارت
     number    رقم إنستاباي / فودافون كاش، 11 رقم من غير مسافات
     method    "instapay" أو "vodafone" أو "both"

   لو عايز تضيف شخص: ضيف سطر جديد بنفس الشكل. لو عايز تشيل واحد: امسح سطره.
   ========================================================================== */

window.PEOPLE_META = {
  siteName: "إيد بإيد",
  placeholderMode: false
};

window.PEOPLE = [
  { name: "دارين مازن",     number: "01288819647", method: "instapay" },
  { name: "حسن الحلاق",     number: "01018192349", method: "instapay" },
  { name: "نور الهدي باسل", number: "01030857802", method: "vodafone" },
  { name: "خديجة زياد",     number: "01037854287", method: "vodafone" },
  { name: "شروق مقداد",     number: "01069761148", method: "instapay" },
  { name: "اسماء شاهين",    number: "01090377606", method: "instapay" },
  { name: "ياسمين حيليس",   number: "01044231945", method: "vodafone" }
];
