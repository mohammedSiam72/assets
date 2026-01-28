$(document).ready(function () {

    // بيانات الحرفيين (Array of Objects)
    const craftsmen = [
        { id: 1, name: "أحمد محمد", job: "كهرباء", phone: "0591234567", image: "images/ahmed.jpg", experience: "10 سنوات" },
        { id: 2, name: "محمود خليل", job: "سباكة", phone: "0597654321", image: "images/mahmoud.jpg", experience: "8 سنوات" },
        { id: 3, name: "سليم أبو علي", job: "نجارة", phone: "0591112233", image: "images/saleem.jpg", experience: "12 سنوات" },
        { id: 4, name: "يوسف أحمد", job: "كهرباء", phone: "0594445555", image: "images/yousef.jpg", experience: "6 سنوات" },
    ];

    // عرض الحرفيين في الصفحة
    function renderCraftsmen() {
        const container = $('#craftsmen-list');
        container.empty();
        craftsmen.forEach(craftsman => {
            const card = `
                <div class="col-md-3 mb-4">
                    <div class="card">
                        <img src="${craftsman.image}" class="card-img-top" alt="${craftsman.name}">
                        <div class="card-body text-center">
                            <h5 class="card-title">${craftsman.name}</h5>
                            <p class="card-text"><strong>التخصص:</strong> ${craftsman.job}</p>
                            <p class="card-text"><strong>الخبرة:</strong> ${craftsman.experience}</p>
                            <p class="card-text"><i class="fas fa-phone"></i> ${craftsman.phone}</p>
                            <button class="btn btn-outline-primary btn-sm contact-btn" data-name="${craftsman.name}">اتصل الآن</button>
                        </div>
                    </div>
                </div>
            `;
            container.append(card);
        });

        $('#craftsmen-list .card-img-top').css({
            height: '200px',      // ارتفاع ثابت
            objectFit: 'cover'    // لمنع تشويه الصورة
        });
    }


    // تفعيل زر الاتصال
    $(document).on('click', '.contact-btn', function () {
        const name = $(this).data('name');
        alert(`سيتم الاتصال بـ ${name} قريبًا!`);
    });

    // معالجة نموذج الاتصال
    $('#contactForm').submit(function (e) {
        e.preventDefault();
        const name = $('#name').val();
        const phone = $('#phone').val();
        const message = $('#message').val();

        // هنا يمكن إرسال البيانات لخادم (في مشروع حقيقي)
        $('#formMessage').html(`<div class="alert alert-success">شكرًا ${name}، سنتواصل معك على ${phone} قريبًا.</div>`);
        $('#contactForm')[0].reset();
    });

    // فلترة حسب التخصص (ميزة إضافية)
    $('#filterSelect').change(function () {
        const selectedJob = $(this).val();
        if (selectedJob === 'all') {
            renderCraftsmen();
        } else {
            const filtered = craftsmen.filter(c => c.job === selectedJob);
            // إعادة العرض بطريقة مشابهة لـ renderCraftsmen لكن مع filtered
        }
    });

    // التهيئة الأولية
    renderCraftsmen();
});


