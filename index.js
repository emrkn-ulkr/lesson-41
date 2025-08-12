const siteContent = {
    nav: {
        'nav-item-1': 'Eğitimler',
        'nav-item-2': 'Eğitmenler',
        'nav-item-3': 'Sorular',
        'nav-item-4': 'Blog',
        'nav-item-5': 'Hakkımızda',
        'nav-item-6': 'İletişim',
    },
    cta: {
        h1: 'Full Stack Web Developer',
        button: 'Kayıt Olun',
    },
    'top-content': {
        'left-h4': 'Kabul Şartları',
        'left-content':
            'Öğrencilerimizde en başta şu iki özelliği arıyoruz: yazılımcı olmak için gereken analitik yatkınlık (ki bunu C-CAT testi ile ölçüyoruz) ve yazılımcı olma konusunda istek ve kararlılık. Şirket olarak başlangıçta öğretim ücreti almıyoruz ve her yetiştirdiğimiz öğrenci için bir maliyetin altına giriyoruz. Bu sebeple, mezun olup başarılı bir kariyere sahip olacağını öngördüğümüz öğrencilere öncelik vermeye gayret ediyoruz.',
        'right-h4': 'Haftalık Program',
        'right-content':
            'Program haftada 40 saatinizi talep ediyor. Tam zamanlı bir işte çalışırken bu zamanı ayırmanız maalesef mümkün değil. Ancak, part-time bir iş veya daha az zorlayıcı son sınıf dersleriyle program rahatlıkla tamamlanabilir. Programın sunduğu önemli bir kolaylık da her ay yeni bir sınıfın açılıyor oluşu.',
    },
    'bottom-content': {
        'left-h4': 'EN YETENEKLİLERİ 6 AY YETİŞTİRİYORUZ.',
        'left-content':
            "Workintech olarak binlerce başvurudan potansiyeli en yüksek olanları seçiyoruz. Her 9 başvurudan 1'i programımıza kabul alıyor. 6 ay süresince Full-Stack Yazılımcı olarak yetiştiriyoruz.",
        'middle-h4': "BOOTCAMPLER'DEN FARKLI-İLK GÜNDEN İŞE HAZIR ADAYLAR",
        'middle-content':
            'Workintech eğitim programı sıfırdan yazılımcı yetiştiren, toplamı bin saati aşan, yoğun ve zorlayıcı bir eğitim. Daha kısa süreli kurslara oranla çok daha sağlam bir temel atıyoruz. Ayrıca Workintech´te sınıf başına bir ücret ödemeniz gerekmiyor.',
        'right-h4':
            'ŞİRKETİNİZE EN UYGUN ADAYLARI SİZİN İÇİN İŞE HAZIR HALE GETİRİYORUZ',
        'right-content':
            "Workintech´in size özel atanmış ise alım uzmanı yıl boyunca sizi en ideal adaylarla buluşturuyor. Programın son aylarında seçtiğiniz adaylar için staj, part-time, oryantasyon gibi programlarınızı Workintech'e entegre etme imkanı sağlıyoruz. Böylece yeni çalışanınız daha ilk günden işe hazır hale geliyor.",
    },
    contact: {
        'contact-h4': 'İLETİŞİM',
        address: 'Bağdat Cad. No:302/1 D:4 Kadıköy İstanbul, Türkiye',
        phone: '+90 (216) 550-5905',
        email: 'bilgi@birsirketsitesi.com.tr',
    },
    footer: {
        copyright: 'Copyright Bir Şirket Sitesi 2023',
    },
    images: {
        'logo-img': 'https://i.ibb.co/42PDMF2/logo.png',
        'cta-img': 'https://i.ibb.co/XssVKxk/cta.png',
        'accent-img': 'https://i.ibb.co/5FZmL26/accent.png',
    },
};

/* Kodlar Buradan aşağıya */
const navA = document.querySelectorAll('header nav a');
const navText = Object.values(siteContent.nav);

navA.forEach((atama, index) => {
    atama.classList.add('italic');
    atama.textContent = navText[index];
});

const imgSrcL = document.getElementById('logo-img');
imgSrcL.setAttribute('src', siteContent.images['logo-img']);

const imgSrcC = document.getElementById('cta-img');
imgSrcC.setAttribute('src', siteContent.images['cta-img']);

const imgAc = document.getElementById('middle-img');
imgAc.setAttribute('src', siteContent.images['accent-img']);

const footer = document.querySelector('footer a');
footer.classList.add('bold');
footer.textContent = siteContent.footer.copyright;

const ctah1 = document.querySelector('.cta-text h1');
const ctaButton = document.querySelector('.cta-text button');
ctah1.textContent = siteContent.cta.h1;
ctaButton.textContent = siteContent.cta.button;

const cContant = document.querySelector('.contact');
const allP = cContant.querySelectorAll('p');
cContant.querySelector('h4').textContent = siteContent['contact']['contact-h4'];
allP[0].textContent = siteContent['contact']['address'];
allP[1].textContent = siteContent['contact']['phone'];
allP[2].textContent = siteContent['contact']['email'];

const topCont = document.querySelectorAll('.top-content .text-content');
topCont[0].querySelector('h4').textContent =
    siteContent['top-content']['left-h4'];
topCont[0].querySelector('p').textContent =
    siteContent['top-content']['left-content'];

topCont[1].querySelector('h4').textContent =
    siteContent['top-content']['right-h4'];
topCont[1].querySelector('p').textContent =
    siteContent['top-content']['right-content'];

const botCont = document.querySelectorAll('.bottom-content .text-content');
botCont[0].querySelector('h4').textContent =
    siteContent['bottom-content']['left-h4'];
botCont[0].querySelector('p').textContent =
    siteContent['bottom-content']['left-content'];
botCont[1].querySelector('h4').textContent =
    siteContent['bottom-content']['middle-h4'];
botCont[1].querySelector('p').textContent =
    siteContent['bottom-content']['middle-content'];
botCont[2].querySelector('h4').textContent =
    siteContent['bottom-content']['right-h4'];
botCont[2].querySelector('p').textContent =
    siteContent['bottom-content']['right-content'];
