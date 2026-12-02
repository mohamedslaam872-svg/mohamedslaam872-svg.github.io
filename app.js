// Mohamed Slaam portfolio — theme toggle, language toggle (EN/AR), work filters
(function () {
  var html = document.documentElement;

  // ---- theme ----
  var themeBtn = document.getElementById('themeToggle');
  function setTheme(t) {
    html.setAttribute('data-theme', t);
    themeBtn.textContent = t === 'dark' ? '☀' : '☾';
    try { localStorage.setItem('ms-theme', t); } catch (e) {}
  }
  themeBtn.addEventListener('click', function () {
    setTheme(html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });
  try { setTheme(localStorage.getItem('ms-theme') || 'dark'); } catch (e) { setTheme('dark'); }

  // ---- i18n ----
  var dict = {
    en: {
      'nav.work': 'Work', 'nav.services': 'Services', 'nav.about': 'About', 'nav.contact': 'Contact',
      'hero.whoami': 'Graphic designer — branding, social media, AI-powered marketing videos.',
      'hero.mission': 'I bring ideas, not just execution.',
      'hero.role': 'Graphic Designer | Branding | Social Media',
      'hero.chip1': '4+ years experience', 'hero.present': 'Present', 'hero.chip3': 'Egypt · Gulf',
      'hero.cta1': 'View work', 'hero.cta2': 'Get in touch',
      'hero.spin': 'click to spin',
      'services.title': 'What I do',
      'services.1.t': 'Brand Identity', 'services.1.d': 'Logos and full visual identities built to last — from the first mark to the complete brand system.',
      'services.2.t': 'Social Media Design', 'services.2.d': 'Feeds, campaigns and seasonal content that move people from awareness to conversion.',
      'services.3.t': 'Advertising', 'services.3.d': 'Visual ad content that supports campaigns and actually achieves their goals.',
      'services.4.t': 'AI-Powered Marketing Videos', 'services.4.d': 'Marketing videos produced with the newest AI workflows, without losing the human idea.',
      'work.title': 'Selected work', 'work.sub': 'Real clients, real briefs. Filter by field.',
      'work.all': 'All', 'work.branding': 'Branding', 'work.social': 'Social Media', 'work.ads': 'Advertising',
      'work.berrys.t': 'Brand Identity', 'work.berrys.d': 'Full identity for a nail-care brand: logo, packaging, bags and stationery.', 'work.berrys.k': 'A soft, premium look that carries from the bag to the feed.',
      'work.dapper.t': 'Brand Identity', 'work.dapper.d': 'Identity and visual language for a menswear label.', 'work.dapper.k': 'Sharp type and disciplined grids for a sharp product.',
      'work.star.t': 'Branding + Social', 'work.star.d': 'Brand visuals and social content for a fashion retailer.', 'work.star.k': 'One visual voice across every drop.',
      'work.hala.t': 'Social Media', 'work.hala.d': 'Travel content and campaign designs for a tourism brand.', 'work.hala.k': 'Destinations people can feel before they book.',
      'work.mv.t': 'Social + Campaigns', 'work.mv.d': 'Awareness and campaign content for a finishing & interior design company.', 'work.mv.k': 'From zero to a page that sells the craft.',
      'work.mnafea.t': 'Campaigns', 'work.mnafea.d': 'Awareness and seasonal campaigns for Mnafea Marketing Agency & Web Solutions.', 'work.mnafea.k': 'Seasonal content all year, never off-brand.',
      'work.marks.t': 'Logo Wall', 'work.marks.d': 'A wall of marks: Madar, El-Alamya, T&D, Multi Vision and more.', 'work.marks.k': 'Every mark earns its place.',
      'work.ramadan.t': 'Ramadan & Occasions', 'work.ramadan.d': 'Visual content for seasonal events and promotions all year.', 'work.ramadan.k': 'Right moment, right look.',
      'work.ads2.t': 'Sales-Driven Design', 'work.ads2.d': 'Designs focused on driving sales and supporting paid campaigns.', 'work.ads2.k': 'Pretty is easy. Selling is the job.',
      'case.title': 'Case study: Multi Vision', 'case.ongoing': 'Ongoing',
      'case.sub': 'A finishing & interior-design company in New Damietta. I run its marketing, not just its designs.',
      'case.1.t': 'Content engine', 'case.1.d': 'Branded educational motion videos, covers and captions: a repeatable system, not one-off posts.',
      'case.2.t': 'Instagram strategy', 'case.2.d': 'A content and growth plan aimed at the first 500 followers, built on teaching before selling.',
      'case.3.t': '11-part marketing plan', 'case.3.d': 'Positioning, audience, content pillars and publishing rhythm, documented and running.',
      'case.note': 'In progress, updated as the campaign grows.',
      'stats.1': 'Years of experience', 'stats.2': 'Brands & clients', 'stats.3': 'Portfolio pages', 'stats.4': 'Adobe tools, mastered',
      'about.title': 'About', 'about.cs': 'Career summary',
      'about.cs.d': 'Creative graphic designer with 4+ years in graphic design, social media and branding. Passionate about AI-powered marketing videos and delivering high-quality work. I bring ideas, not just execution, to make clients happy.',
      'about.xp': 'Experience', 'about.xp.t': 'Graphic Designer — Freelance & personal projects',
      'about.xp.1': 'Designed logos, social media posts and marketing visuals.',
      'about.xp.2': 'Created brand identities and visual concepts for various projects.',
      'about.xp.3': 'Delivered creative designs for digital platforms using Adobe Photoshop & Illustrator.',
      'about.skills': 'Software skills', 'about.partners': 'Partners of success',
      'about.partners.d': 'Al-Hayat Medical Labs · Multi Vision · Mnafea · Madar · El-Alamya · T&D · Berry\'s Nails · Dapper · Hala Tourism · Star Fashion',
      'contact.title': 'Keep in touch', 'contact.sub': 'Have a brand to build or a feed to fix? My inbox is open.',
      'footer.made': 'Designed & built with taste.'
    },
    ar: {
      'nav.work': 'الشغل', 'nav.services': 'الخدمات', 'nav.about': 'عني', 'nav.contact': 'تواصل',
      'hero.whoami': 'مصمم جرافيك — هوية بصرية، سوشيال ميديا، وفيديوهات تسويق بالذكاء الاصطناعي.',
      'hero.mission': 'أنا بجيب أفكار، مش بس تنفيذ.',
      'hero.role': 'جرافيك ديزاينر | هوية بصرية | سوشيال ميديا',
      'hero.chip1': 'أكتر من 4 سنين خبرة', 'hero.present': 'دلوقتي', 'hero.chip3': 'مصر · الخليج',
      'hero.cta1': 'شوف الشغل', 'hero.cta2': 'كلمني',
      'hero.spin': 'دوس عشان تلف',
      'services.title': 'بعمل إيه',
      'services.1.t': 'هوية بصرية', 'services.1.d': 'لوجوهات وهويات بصرية كاملة معمولة تعيش — من أول العلامة لحد سيستم البراند الكامل.',
      'services.2.t': 'تصميم سوشيال ميديا', 'services.2.d': 'فيدات وحملات ومحتوى مواسم يودّي الناس من الوعي للتحويل.',
      'services.3.t': 'إعلانات', 'services.3.d': 'محتوى إعلاني بصري يدعم الحملات ويحقق أهدافها فعلاً.',
      'services.4.t': 'فيديوهات تسويق بالذكاء الاصطناعي', 'services.4.d': 'فيديوهات تسويقية بأحدث تقنيات الـAI، من غير ما تضيع الفكرة الإنسانية.',
      'work.title': 'من الشغل', 'work.sub': 'عملاء حقيقيين، وبريفات حقيقية. فلتر حسب المجال.',
      'work.all': 'الكل', 'work.branding': 'هوية بصرية', 'work.social': 'سوشيال ميديا', 'work.ads': 'إعلانات',
      'work.berrys.t': 'هوية بصرية', 'work.berrys.d': 'هوية كاملة لبراند عناية بالأظافر: لوجو، عبوات، أكياس وستيشنري.', 'work.berrys.k': 'شكل ناعم وفخم بيمشي من الكيس للفيد.',
      'work.dapper.t': 'هوية بصرية', 'work.dapper.d': 'هوية ولغة بصرية لبراند ملابس رجالي.', 'work.dapper.k': 'تايبوجرافي حاد وجريد منضبط لمنتج حاد.',
      'work.star.t': 'براندينج + سوشيال', 'work.star.d': 'هوية بصرية ومحتوى سوشيال لمتجر أزياء.', 'work.star.k': 'صوت بصري واحد في كل نزلة.',
      'work.hala.t': 'سوشيال ميديا', 'work.hala.d': 'محتوى سفر وتصميمات حملات لبراند سياحة.', 'work.hala.k': 'وجهات الناس بتحس بيها قبل ما تحجز.',
      'work.mv.t': 'سوشيال + حملات', 'work.mv.d': 'محتوى وعي وحملات لشركة تشطيبات وتصميم داخلي.', 'work.mv.k': 'من الصفر لصفحة بتبيع الصنعة.',
      'work.mnafea.t': 'حملات', 'work.mnafea.d': 'حملات وعي ومواسم لوكالة منافع للتسويق وحلول الويب.', 'work.mnafea.k': 'محتوى مواسم طول السنة، ودايماً على البراند.',
      'work.marks.t': 'حائط اللوجوهات', 'work.marks.d': 'مجموعة علامات: مدار، العلمية، T&D، مالتي فيجن وغيرهم.', 'work.marks.k': 'كل علامة بتستاهل مكانها.',
      'work.ramadan.t': 'رمضان والمناسبات', 'work.ramadan.d': 'محتوى بصري للمناسبات والعروض على مدار السنة.', 'work.ramadan.k': 'اللحظة الصح، بالشكل الصح.',
      'work.ads2.t': 'تصميم يبيع', 'work.ads2.d': 'تصميمات موجهة لدعم المبيعات والحملات الممولة.', 'work.ads2.k': 'الجمال سهل. البيع هو الشغلانة.',
      'case.title': 'قصة شغل: مالتي فيجن', 'case.ongoing': 'مستمرة',
      'case.sub': 'شركة تشطيبات وتصميم داخلي في دمياط الجديدة. أنا ماسك التسويق كله، مش بس التصميمات.',
      'case.1.t': 'ماكينة المحتوى', 'case.1.d': 'فيديوهات موشن تعليمية بالبراند، أغلفة وكابشنز: سيستم بيتكرر، مش بوستات عشوائية.',
      'case.2.t': 'استراتيجية إنستجرام', 'case.2.d': 'خطة محتوى ونمو هدفها أول 500 متابع، مبنية على التعليم قبل البيع.',
      'case.3.t': 'خطة تسويق من 11 محور', 'case.3.d': 'مكانة البراند، الجمهور، محاور المحتوى وإيقاع النشر، كلها مكتوبة وشغالة.',
      'case.note': 'شغل مستمر، بيتحدّث أول بأول مع نمو الحملة.',
      'stats.1': 'سنين خبرة', 'stats.2': 'براند وعميل', 'stats.3': 'صفحة بورتفوليو', 'stats.4': 'برامج أدوبي',
      'about.title': 'عني', 'about.cs': 'الملخص المهني',
      'about.cs.d': 'مصمم جرافيك مبدع بخبرة أكتر من 4 سنين في الجرافيك ديزاين والسوشيال ميديا والهوية البصرية. شغوف بفيديوهات التسويق بالذكاء الاصطناعي وتسليم شغل بجودة عالية. أنا بجيب أفكار، مش بس تنفيذ، عشان العميل يبقى مبسوط.',
      'about.xp': 'الخبرة', 'about.xp.t': 'جرافيك ديزاينر — فريلانس ومشاريع شخصية',
      'about.xp.1': 'تصميم لوجوهات وبوستات سوشيال ميديا وخامات تسويقية.',
      'about.xp.2': 'بناء هويات بصرية وكونسبتس لمشاريع مختلفة.',
      'about.xp.3': 'تسليم تصميمات للمنصات الرقمية بفوتوشوب وإليستريتور.',
      'about.skills': 'البرامج', 'about.partners': 'شركاء النجاح',
      'about.partners.d': 'الحياة للتحاليل الطبية · مالتي فيجن · منافع · مدار · العلمية · T&D · Berry\'s Nails · Dapper · هلا للسياحة · ستار فاشن',
      'contact.title': 'خليك على تواصل', 'contact.sub': 'عندك براند يتبني أو فيد يتظبط؟ الإيميل مفتوح.',
      'footer.made': 'مصمم ومتنفذ بذوق.'
    }
  };

  var langBtn = document.getElementById('langToggle');
  function setLang(l) {
    var d = dict[l];
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (d[k]) el.textContent = d[k];
    });
    html.setAttribute('lang', l);
    html.setAttribute('dir', l === 'ar' ? 'rtl' : 'ltr');
    langBtn.textContent = l === 'ar' ? 'EN' : 'عربي';
    try { localStorage.setItem('ms-lang', l); } catch (e) {}
  }
  langBtn.addEventListener('click', function () {
    setLang(html.getAttribute('lang') === 'ar' ? 'en' : 'ar');
  });
  try { setLang(localStorage.getItem('ms-lang') || 'en'); } catch (e) { setLang('en'); }

  // ---- hero typewriter: name types out, then rotating roles ----
  var typeNameEl = document.getElementById('typeName');
  var typeRoleEl = document.getElementById('typeRole');
  var nameCursor = document.getElementById('nameCursor');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (typeNameEl && typeRoleEl && !reduceMotion) {
    var roles = ['Graphic Designer', 'Branding', 'Social Media', 'AI Marketing Videos'];
    var startType = function () {
      var name = 'Mohamed Slaam';
      typeNameEl.textContent = '';
      typeRoleEl.textContent = '';
      var ni = 0;
      var nt = setInterval(function () {
        typeNameEl.textContent += name[ni++];
        if (ni >= name.length) {
          clearInterval(nt);
          if (nameCursor) nameCursor.style.display = 'none';
          setTimeout(typeRoleLoop, 300);
        }
      }, 75);
      var ri = 0;
      var typeRoleLoop = function () {
        var word = roles[ri % roles.length];
        var ci = 0;
        var ct = setInterval(function () {
          typeRoleEl.textContent = word.slice(0, ++ci);
          if (ci >= word.length) {
            clearInterval(ct);
            setTimeout(function () { eraseRole(word); }, 1600);
          }
        }, 60);
      };
      var eraseRole = function (word) {
        var ci = word.length;
        var et = setInterval(function () {
          typeRoleEl.textContent = word.slice(0, --ci);
          if (ci <= 0) { clearInterval(et); ri++; setTimeout(typeRoleLoop, 350); }
        }, 28);
      };
    };
    setTimeout(startType, 450);
  }

  // ---- hero avatar: click to spin ----
  var avatar = document.getElementById('heroAvatar');
  if (avatar) {
    var spin = function () {
      avatar.classList.remove('is-spinning');
      void avatar.offsetWidth;
      avatar.classList.add('is-spinning');
    };
    avatar.addEventListener('click', spin);
    avatar.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); spin(); }
    });
    avatar.addEventListener('animationend', function () { avatar.classList.remove('is-spinning'); });
  }

  // ---- scroll reveal: sections and cards animate in as you scroll ----
  if (!reduceMotion && 'IntersectionObserver' in window) {
    var rv = [];
    document.querySelectorAll('.section__title,.section__sub').forEach(function (el) { rv.push([el, '', 0]); });
    document.querySelectorAll('.grid--4 .hl-card').forEach(function (el, i) { rv.push([el, i % 2 ? 'reveal--left' : 'reveal--right', (i % 4) * 70]); });
    document.querySelectorAll('#workGrid .card').forEach(function (el, i) { rv.push([el, '', (i % 3) * 70]); });
    document.querySelectorAll('.stats .stat').forEach(function (el, i) { rv.push([el, '', i * 70]); });
    document.querySelectorAll('.contact-grid .contact-card').forEach(function (el, i) { rv.push([el, '', (i % 3) * 70]); });
    var caseMedia = document.querySelector('.case__media');
    if (caseMedia) rv.push([caseMedia, 'reveal--left', 0]);
    document.querySelectorAll('.case__point,.case__note').forEach(function (el, i) { rv.push([el, 'reveal--right', i * 70]); });
    var aboutText = document.querySelector('.about__text');
    if (aboutText) rv.push([aboutText, 'reveal--left', 0]);
    var aboutSide = document.querySelector('.about__side');
    if (aboutSide) rv.push([aboutSide, 'reveal--right', 0]);
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    rv.forEach(function (t) {
      t[0].classList.add('reveal');
      if (t[1]) t[0].classList.add(t[1]);
      if (t[2]) t[0].style.transitionDelay = t[2] + 'ms';
      io.observe(t[0]);
    });
  }

  // ---- work filters ----
  var filters = document.querySelectorAll('.filter');
  var cards = document.querySelectorAll('#workGrid .card');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filters.forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
      var f = btn.getAttribute('data-filter');
      cards.forEach(function (c) {
        var show = f === 'all' || (c.getAttribute('data-cat') || '').split(' ').indexOf(f) !== -1;
        c.classList.toggle('is-hidden', !show);
      });
    });
  });

  // ---- lightbox gallery ----
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lbImg');
  var lbTitle = document.getElementById('lbTitle');
  var lbCount = document.getElementById('lbCount');
  var items = [];
  document.querySelectorAll('#workGrid .card').forEach(function (card, i) {
    var img = card.querySelector('.card__cover img');
    items.push({ src: img.getAttribute('src'), alt: img.getAttribute('alt') || '', card: card });
    card.addEventListener('click', function () { openLb(i); });
  });
  document.querySelectorAll('.case__covers img').forEach(function (img) {
    var idx = items.length;
    items.push({ src: img.getAttribute('src'), alt: img.getAttribute('alt') || '', title: img.getAttribute('data-title') || '' });
    img.addEventListener('click', function () { openLb(idx); });
  });
  var cur = 0;
  function render() {
    var it = items[cur];
    lbImg.src = it.src;
    lbImg.alt = it.alt;
    var h3 = it.card ? it.card.querySelector('.card__body h3') : null;
    lbTitle.textContent = it.title || (h3 ? h3.textContent.trim() : '');
    lbCount.textContent = (cur + 1) + ' / ' + items.length;
    [items[(cur + 1) % items.length], items[(cur - 1 + items.length) % items.length]].forEach(function (x) {
      var pre = new Image(); pre.src = x.src;
    });
  }
  function openLb(i) { cur = i; render(); lb.hidden = false; document.body.style.overflow = 'hidden'; }
  function closeLb() { lb.hidden = true; document.body.style.overflow = ''; }
  function step(d) { cur = (cur + d + items.length) % items.length; render(); }
  document.getElementById('lbClose').addEventListener('click', closeLb);
  document.getElementById('lbNext').addEventListener('click', function (e) { e.stopPropagation(); step(1); });
  document.getElementById('lbPrev').addEventListener('click', function (e) { e.stopPropagation(); step(-1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb();
    else if (e.key === 'ArrowRight') step(1);
    else if (e.key === 'ArrowLeft') step(-1);
  });
  var touchX = null;
  lb.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
  }, { passive: true });
})();
