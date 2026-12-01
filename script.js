const openFormBtn = document.getElementById('openFormBtn');
const formModal = document.getElementById('formModal');
const closeBtn = document.querySelector('.close-btn');
const studentForm = document.getElementById('studentForm');

// فتح نافذة التسجيل
openFormBtn.addEventListener('click', () => {
    formModal.style.display = 'flex';
});

// إغلاق النافذة عند الضغط على علامة الإغلاق
closeBtn.addEventListener('click', () => {
    formModal.style.display = 'none';
});

// إغلاق النافذة عند الضغط خارج محتواها
window.addEventListener('click', (event) => {
    if (event.target === formModal) {
        formModal.style.display = 'none';
    }
});

// إرسال البيانات إلى واتساب
studentForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const studentName = document.getElementById('studentName').value.trim();
    const selectedSubjects = Array.from(
        document.querySelectorAll('input[name="subject"]:checked')
    ).map((checkbox) => checkbox.value);

    if (!studentName) {
        alert('من فضلك اكتب اسم الطالب.');
        return;
    }

    if (selectedSubjects.length === 0) {
        alert('من فضلك اختر مادة واحدة على الأقل.');
        return;
    }

    const phoneNumber = '201010259501'; // الرقم بصيغة واتساب الدولية لمصر
    const message =
        `مرحباً بمنصة الشيماء التعليمية،\n` +
        `أرغب في التسجيل كطالب:\n` +
        `الاسم: ${studentName}\n` +
        `المواد المختارة: ${selectedSubjects.join(' و ')}`;

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
});