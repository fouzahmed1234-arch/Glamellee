

  const form = document.querySelector("form");/*خزن لي اول نموذج formتلاقيه في الصفحه وسميه formعشان اقدر استخدمه بعدين */


  form.addEventListener("submit", function(e) {
    e.preventDefault()//;اذا المستخدم ارسل انه ارسال شغل الكود

    // إشعار ترحيبي
    alert(" Wlocome to the Store Glamelle");
    //حفظ المنتج في السلة 
    const product ="pink Blushset"//يخزن اسم المنتج الذي اختارة
    localStorage.setItem("cartItem",product);//;يحفظ اسم المنتج
    alert("The product has been added to the cart")


    // تحويل الى الصفحة الرئيسة
    window.location.href = "../index.html";
  });