document.addEventListener('DOMContentLoaded', () => {
    const cartButton = document.getElementById('cart-btn');
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    let cartCount = 0;

    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            cartCount++;
            cartButton.textContent = `🛒 (${cartCount})`;
            alert('تم إضافة المنتج للسلة!');
            // هنا يمكنك إضافة منطق أكثر تعقيدًا مثل إضافة تفاصيل المنتج لقائمة السلة
        });
    });

    // مثال على تفاعل آخر: إظهار رسالة عند النقر على زر التسوق الآن
    const shopNowButton = document.querySelector('.shop-now-btn');
    shopNowButton.addEventListener('click', () => {
        // يمكن تغيير هذه الوظيفة لتمرير المستخدم إلى قسم المنتجات
        document.querySelector('.products-container').scrollIntoView({ behavior: 'smooth' });
    });
});