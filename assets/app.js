/* ==========================================================================
   Fazel1688 — Pure Vanilla JavaScript (Zero Build, GitHub Pages Ready)
   Handles: Navigation, Glass Header, LocalStorage Projects, Multi-Page
   Generator, Live Studio Editor, Publish Modal, HTML Export, Shopping Cart,
   and Direct Telegram Ordering.
   ========================================================================== */

(function () {
  'use strict';

  var STORAGE_KEY_PROJECTS = 'fazel1688_projects_v1';
  var STORAGE_KEY_CART = 'fazel1688_cart_v1';
  var TELEGRAM_HANDLE = 'Fazel1688';

  var ACCENT_MAP = {
    crimson: { primary: '#93000B', hover: '#B91C1C', soft: '#FFECEA' },
    ocean: { primary: '#006399', hover: '#00497F', soft: '#E7F2FF' },
    forest: { primary: '#15803D', hover: '#14532D', soft: '#DCFCE7' },
    slate: { primary: '#1A1C1C', hover: '#333535', soft: '#EEEEEE' },
  };

  /* -------------------- Utilities -------------------- */
  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function toPersianDigits(input) {
    var digits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    return String(input).replace(/\d/g, function (d) {
      return digits[Number(d)];
    });
  }

  function formatToman(amount) {
    var num = Number(amount) || 0;
    return toPersianDigits(num.toLocaleString('en-US')) + ' تومان';
  }

  function showToast(message) {
    var existing = document.querySelector('.toast');
    if (existing) existing.remove();
    var el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    el.innerHTML =
      '<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>' +
      '<span>' + escapeHtml(message) + '</span>';
    document.body.appendChild(el);
    setTimeout(function () {
      if (el.parentNode) el.remove();
    }, 2600);
  }

  function copyText(text, onDone) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () {
          if (onDone) onDone(true);
        },
        function () {
          fallbackCopy(text, onDone);
        }
      );
    } else {
      fallbackCopy(text, onDone);
    }
  }

  function fallbackCopy(text, onDone) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      if (onDone) onDone(true);
    } catch (e) {
      if (onDone) onDone(false);
    }
  }

  function sanitizeSlug(raw) {
    var s = String(raw || '')
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 32);
    return s || 'site-' + Date.now().toString(36).slice(-5);
  }

  /* -------------------- Seed Data -------------------- */
  var INITIAL_PROJECTS = [
    {
      id: 'mahtab-style',
      name: 'فروشگاه پوشاک مهتاب',
      slug: 'mahtab-style',
      url: 'https://mahtab-style.fazel1688.ir',
      description: 'فروشگاه اینترنتی لباس شامل صفحه اصلی، محصولات، درباره ما و تماس با ما.',
      prompt: 'یک فروشگاه اینترنتی لباس بساز با صفحه محصولات، درباره ما و تماس با ما.',
      status: 'published',
      category: 'shop',
      accentColor: 'crimson',
      updatedAtLabel: 'امروز',
      updatedAt: Date.now() - 1800000,
      livePageHref: 'products.html',
      quickSuggestions: [
        { label: '+ بخش تخفیف ویژه', prompt: 'بخش تخفیف ویژه فصل را به صفحه اصلی اضافه کن' },
        { label: 'تغییر صفحه تماس با ما', prompt: 'ساعات کاری فروشگاه را در صفحه تماس با ما پررنگ‌تر کن' },
      ],
      messages: [
        {
          role: 'user',
          text: 'یک فروشگاه اینترنتی لباس بساز با صفحه محصولات، درباره ما و تماس با ما.',
        },
        {
          role: 'assistant',
          title: 'ساخت سایت انجام شد',
          text: '۴ صفحه مستقل (صفحه اصلی، محصولات، درباره ما و تماس با ما) طراحی و به هم متصل شدند. هر تغییری می‌خواهید پایین بنویسید.',
        },
      ],
      pages: [
        {
          key: 'home',
          title: 'صفحه اصلی',
          slug: '',
          layout: 'home',
          headline: 'کالکشن پاییز و زمستان ۱۴۰۵',
          subheadline:
            'طراحی مینیمال، پارچه‌های طبیعی و دوخت دست‌دوز ایرانی برای استایل روزمره و رسمی شما.',
          ctaLabel: 'مشاهده محصولات',
          ctaTargetPage: 'products',
          heroImage: 'assets/images/fashion_hero.jpg',
          items: [
            {
              id: 'coat-beige',
              title: 'بارانی کلاسیک بژ',
              subtitle: 'پارچه کتان ضدآب با آستر نخی',
              price: '۳,۸۵۰,۰۰۰ تومان',
              category: 'پالتو و بارانی',
              image: 'assets/images/fashion_coat.jpg',
            },
            {
              id: 'knit-brick',
              title: 'بافت پشمی آجری',
              subtitle: 'الیاف طبیعی مرینوس نرم و گرم',
              price: '۱,۹۲۰,۰۰۰ تومان',
              category: 'بافت و پلیور',
              image: 'assets/images/fashion_knit.jpg',
            },
          ],
        },
        {
          key: 'products',
          title: 'محصولات',
          slug: 'products',
          layout: 'catalog',
          headline: 'همه محصولات فروشگاه',
          subheadline: 'جدیدترین لباس‌های فصل با امکان سفارش سریع از طریق تلگرام',
          items: [
            {
              id: 'coat-beige',
              title: 'بارانی کلاسیک بژ',
              subtitle: 'سایزبندی ۱ تا ۴ — دوخت کارگاهی تهران',
              price: '۳,۸۵۰,۰۰۰ تومان',
              category: 'پالتو و بارانی',
              meta: 'موجود',
              image: 'assets/images/fashion_coat.jpg',
            },
            {
              id: 'knit-brick',
              title: 'بافت پشمی آجری',
              subtitle: 'بافت درشت دستی با تن‌خور آزاد',
              price: '۱,۹۲۰,۰۰۰ تومان',
              category: 'بافت و پلیور',
              meta: 'موجود',
              image: 'assets/images/fashion_knit.jpg',
            },
            {
              id: 'linen-shirt',
              title: 'شومیز لینن استخوانی',
              subtitle: 'پارچه خنک و تنفس‌پذیر مناسب استفاده روزمره',
              price: '۱,۲۸۰,۰۰۰ تومان',
              category: 'شومیز و پیراهن',
              meta: 'موجود',
            },
            {
              id: 'wool-trouser',
              title: 'شلوار فوتر ذغالی',
              subtitle: 'برش راسته کلاسیک با کمر بلند',
              price: '۲,۱۵۰,۰۰۰ تومان',
              category: 'شلوار',
              meta: 'تعداد محدود',
            },
          ],
        },
        {
          key: 'about',
          title: 'درباره ما',
          slug: 'about',
          layout: 'about',
          headline: 'درباره گالری پوشاک مهتاب',
          subheadline: 'ترکیب طراحی مینیمال امروزی با دوخت اصیل و پارچه‌های ماندگار',
          body: 'گالری مهتاب از سال ۱۳۹۸ با تمرکز بر پارچه‌های الیاف طبیعی و دوخت دقیق در تهران فعالیت خود را آغاز کرد. تمام سفارش‌ها با بسته‌بندی اختصاصی و ارسال سریع به سراسر ایران فرستاده می‌شوند.',
          infoBlocks: [
            { title: 'الیاف طبیعی', content: 'استفاده از کتان، لینن و پشم مرغوب از کارگاه‌های معتبر داخلی.' },
            { title: 'تعویض سایز رایگان', content: 'امکان تعویض سایز تا ۷ روز پس از تحویل سفارش.' },
          ],
        },
        {
          key: 'contact',
          title: 'تماس با ما',
          slug: 'contact',
          layout: 'contact',
          headline: 'تماس با ما',
          subheadline: 'برای راهنمایی سایز یا ثبت سفارش مستقیم با ما در ارتباط باشید.',
          infoBlocks: [
            { title: 'شعبه مرکزی تهران', content: 'خیابان فرشته، پلاک ۴۲ — همه‌روزه ۱۰ تا ۲۱' },
            { title: 'پشتیبانی سفارش‌ها', content: '021-22048810', isMono: true },
            { title: 'سفارش تلگرام', content: '@' + TELEGRAM_HANDLE, isMono: true },
            { title: 'ایمیل فروشگاه', content: 'hello@mahtab-style.ir', isMono: true },
          ],
        },
      ],
    },
    {
      id: 'arash-rezaei',
      name: 'رزومه شخصی آرش رضایی',
      slug: 'arash-rezaei',
      url: 'https://arash-rezaei.fazel1688.ir',
      description: 'سایت شخصی و رزومه با صفحات معرفی، نمونه‌کارها و فرم ارتباط مستقیم.',
      prompt: 'یک سایت شخصی و رزومه طراحی کن شامل معرفی، سوابق کاری، نمونه پروژه‌ها و فرم ارتباط مستقیم.',
      status: 'draft',
      category: 'portfolio',
      accentColor: 'ocean',
      updatedAtLabel: 'دیروز',
      updatedAt: Date.now() - 86400000,
      quickSuggestions: [
        { label: '+ مهارت‌های تخصصی', prompt: 'بخش مهارت‌ها و ابزارهای طراحی را به صفحه اصلی اضافه کن' },
        { label: 'افزودن نمونه‌کار جدید', prompt: 'یک پروژه جدید اپلیکیشن مالی به صفحه نمونه‌کارها اضافه کن' },
      ],
      messages: [
        {
          role: 'user',
          text: 'یک سایت شخصی و رزومه طراحی کن شامل معرفی، سوابق کاری، نمونه پروژه‌ها و فرم ارتباط مستقیم.',
        },
        {
          role: 'assistant',
          title: 'پیش‌نویس آماده شد',
          text: '۳ صفحه مستقل (معرفی، نمونه‌کارها و ارتباط با من) ساخته شدند و آماده بررسی و انتشار هستند.',
        },
      ],
      pages: [
        {
          key: 'home',
          title: 'معرفی',
          slug: '',
          layout: 'home',
          headline: 'آرش رضایی — طراح محصول و رابط کاربری',
          subheadline: 'بیش از ۷ سال تجربه در طراحی محصولات دیجیتال و ساده کردن تجربه‌های پیچیده کاربری.',
          ctaLabel: 'مشاهده نمونه‌کارها',
          ctaTargetPage: 'projects',
          items: [
            { id: 'ar-p1', title: 'بازطراحی پنل فروشگاه‌ساز', subtitle: 'افزایش نرخ تکمیل ثبت‌نام', category: 'طراحی محصول', meta: '۱۴۰۴' },
            { id: 'ar-p2', title: 'اپلیکیشن رزرو نوبت پزشکی', subtitle: 'جریان رزرو ساده و سریع', category: 'موبایل', meta: '۱۴۰۳' },
          ],
        },
        {
          key: 'projects',
          title: 'نمونه‌کارها',
          slug: 'projects',
          layout: 'catalog',
          headline: 'منتخب پروژه‌های انجام‌شده',
          subheadline: 'مطالعات موردی در حوزه‌های فروشگاه‌ساز، سلامت دیجیتال و فین‌تک',
          items: [
            { id: 'ar-p1', title: 'بازطراحی پنل فروشگاه‌ساز', subtitle: 'تحقیقات کاربری و دیزاین‌سیستم', category: 'SaaS', meta: '۱۴۰۴' },
            { id: 'ar-p2', title: 'اپلیکیشن رزرو نوبت پزشکی', subtitle: 'نسخه iOS و Android', category: 'سلامت', meta: '۱۴۰۳' },
            { id: 'ar-p3', title: 'سیستم طراحی وب‌سایت خبری', subtitle: 'استانداردسازی تایپوگرافی فارسی', category: 'رسانه', meta: '۱۴۰۲' },
          ],
        },
        {
          key: 'contact',
          title: 'ارتباط با من',
          slug: 'contact',
          layout: 'contact',
          headline: 'همکاری و ارتباط مستقیم',
          subheadline: 'برای مشاوره طراحی یا همکاری پروژه‌ای پیام بگذارید.',
          infoBlocks: [
            { title: 'ایمیل مستقیم', content: 'arash.rezaei@example.ir', isMono: true },
            { title: 'موقعیت مکانی', content: 'تهران — حضوری و دورکاری' },
          ],
        },
      ],
    },
    {
      id: 'parsmotor',
      name: 'نمایشگاه خودروی پارس‌موتور',
      slug: 'parsmotor',
      url: 'https://parsmotor.fazel1688.ir',
      description: 'سایت فروش خودرو همراه با گالری تصاویر، مشخصات فنی و صفحه مشاوره خرید.',
      prompt: 'یک سایت فروش خودرو با تصاویر و مشخصات خودروها بساز همراه با فیلتر مدل و تماس با نمایشگاه.',
      status: 'published',
      category: 'auto',
      accentColor: 'slate',
      updatedAtLabel: '۳ روز پیش',
      updatedAt: Date.now() - 86400000 * 3,
      quickSuggestions: [
        { label: '+ شرایط فروش اقساطی', prompt: 'بخش شرایط فروش اقساطی ویژه را به صفحه اصلی اضافه کن' },
        { label: 'افزودن خودروی جدید', prompt: 'یک خودروی شاسی‌بلند لوکس جدید به فهرست موجودی اضافه کن' },
      ],
      messages: [
        {
          role: 'user',
          text: 'یک سایت فروش خودرو با تصاویر و مشخصات خودروها بساز همراه با فیلتر مدل و تماس با نمایشگاه.',
        },
        {
          role: 'assistant',
          title: 'ساخت سایت انجام شد',
          text: '۵ صفحه مستقل برای نمایشگاه پارس‌موتور طراحی و روی لینک اختصاصی منتشر شد.',
        },
      ],
      pages: [
        {
          key: 'home',
          title: 'صفحه اصلی',
          slug: '',
          layout: 'home',
          headline: 'نمایشگاه تخصصی خودروهای لوکس و مدرن',
          subheadline: 'کارشناسی دقیق بدنه و فنی، ضمانت اصالت مدارک و تحویل مطمئن در کمترین زمان ممکن.',
          ctaLabel: 'مشاهده موجودی خودروها',
          ctaTargetPage: 'inventory',
          heroImage: 'assets/images/parsmotor_hero.jpg',
          items: [
            {
              id: 'car-1',
              title: 'سدان برقی سری E خاکستری',
              subtitle: 'مدل ۲۰۲۵ — کارکرد صفر',
              price: '۸,۹۰۰,۰۰۰,۰۰۰ تومان',
              category: 'سدان لوکس',
              image: 'assets/images/parsmotor_hero.jpg',
            },
            {
              id: 'car-2',
              title: 'کراس‌اوور توربو AWD مشکی',
              subtitle: 'مدل ۱۴۰۴ — دو دیفرانسیل',
              price: '۳,۶۵۰,۰۰۰,۰۰۰ تومان',
              category: 'شاسی‌بلند',
            },
          ],
        },
        {
          key: 'inventory',
          title: 'موجودی خودروها',
          slug: 'inventory',
          layout: 'catalog',
          headline: 'خودروهای موجود در نمایشگاه',
          subheadline: 'تمامی خودروها دارای برگه کارشناسی معتبر رنگ و فنی هستند.',
          items: [
            {
              id: 'car-1',
              title: 'سدان برقی سری E خاکستری',
              subtitle: 'شتاب ۰ تا ۱۰۰ در ۴.۵ ثانیه — پیمایش ۶۲۰ کیلومتر',
              price: '۸,۹۰۰,۰۰۰,۰۰۰ تومان',
              category: 'سدان لوکس',
              image: 'assets/images/parsmotor_hero.jpg',
            },
            {
              id: 'car-2',
              title: 'کراس‌اوور توربو AWD مشکی',
              subtitle: 'موتور ۲.۰ لیتری توربو — سقف پانوراما',
              price: '۳,۶۵۰,۰۰۰,۰۰۰ تومان',
              category: 'شاسی‌بلند',
            },
            {
              id: 'car-3',
              title: 'سدان هیبریدی سفید صدفی',
              subtitle: 'مصرف سوخت ۴.۵ لیتر — صفر کیلومتر',
              price: '۲,۹۸۰,۰۰۰,۰۰۰ تومان',
              category: 'هیبریدی',
            },
          ],
        },
        {
          key: 'services',
          title: 'خدمات',
          slug: 'services',
          layout: 'about',
          headline: 'خدمات کارشناسی و انتقال سند',
          subheadline: 'همراهی تخصصی از انتخاب تا تنظیم سند رسمی',
          body: 'پارس‌موتور با بیش از ۱۵ سال سابقه در خرید و فروش خودروهای وارداتی و مونتاژی، کارشناسی ۱۸۰ نقطه‌ای فنی و بدنه و تنظیم قرارداد شفاف حقوقی را ارائه می‌دهد.',
        },
        {
          key: 'terms',
          title: 'شرایط خرید',
          slug: 'terms',
          layout: 'about',
          headline: 'راهنمای خرید و مدارک لازم',
          subheadline: 'امکان بازدید حضوری و تست رانندگی با هماهنگی قبلی',
          infoBlocks: [
            { title: 'بازدید حضوری', content: 'شنبه تا پنج‌شنبه ۹:۳۰ تا ۲۰:۳۰' },
            { title: 'مدارک مورد نیاز', content: 'کارت ملی هوشمند خریدار و برگه احراز محل سکونت' },
          ],
        },
        {
          key: 'contact',
          title: 'تماس با ما',
          slug: 'contact',
          layout: 'contact',
          headline: 'تماس و بازدید حضوری',
          subheadline: 'برای استعلام قیمت روز و رزرو بازدید تماس بگیرید.',
          infoBlocks: [
            { title: 'نشانی نمایشگاه', content: 'تهران، بزرگراه اشرفی اصفهانی، نبش خیابان طاهری، پلاک ۱۸' },
            { title: 'تلفن مشاوره', content: '021-44091120', isMono: true },
          ],
        },
      ],
    },
    {
      id: 'negaheno-news',
      name: 'پایگاه خبری نگاه نو',
      slug: 'negaheno',
      url: 'https://negaheno.fazel1688.ir',
      description: 'سایت خبری چندصفحه‌ای با دسته‌بندی اقتصادی، فناوری، فرهنگی و صفحه تحریریه.',
      prompt: 'یک سایت خبری با دسته‌بندی اخبار طراحی کن شامل اخبار داغ، دسته‌بندی موضوعی و درباره تحریریه.',
      status: 'draft',
      category: 'news',
      accentColor: 'ocean',
      updatedAtLabel: 'هفته گذشته',
      updatedAt: Date.now() - 86400000 * 7,
      quickSuggestions: [
        { label: '+ یادداشت روز سردبیر', prompt: 'یک بخش ویژه یادداشت روز سردبیر به صفحه اخبار داغ اضافه کن' },
        { label: 'افزودن خبر فناوری', prompt: 'یک خبر تازه درباره هوش مصنوعی به بخش اخبار اضافه کن' },
      ],
      messages: [
        {
          role: 'user',
          text: 'یک سایت خبری با دسته‌بندی اخبار طراحی کن شامل اخبار داغ، دسته‌بندی موضوعی و درباره تحریریه.',
        },
        {
          role: 'assistant',
          title: 'پیش‌نویس آماده شد',
          text: '۶ صفحه خبری با دسته‌بندی موضوعی ساخته شدند و آماده انتشار هستند.',
        },
      ],
      pages: [
        {
          key: 'home',
          title: 'اخبار داغ',
          slug: '',
          layout: 'home',
          headline: 'تازه‌ترین گزارش‌ها و تحلیل‌های روز',
          subheadline: 'پوشش دقیق و سریع تحولات اقتصادی، فناوری و فرهنگ معاصر.',
          ctaLabel: 'مشاهده اخبار اقتصاد',
          ctaTargetPage: 'economy',
          items: [
            { id: 'nn-1', title: 'رشد سرمایه‌گذاری در استارتاپ‌های هوش مصنوعی داخلی', subtitle: 'تیم‌های محصول‌محور بیشترین جذب سرمایه را داشته‌اند.', category: 'فناوری', meta: '۲ ساعت پیش' },
            { id: 'nn-2', title: 'تحلیل بازار مسکن و چشم‌انداز معاملات پاییزی', subtitle: 'بررسی شاخص‌های عرضه و تقاضا در کلان‌شهرها.', category: 'اقتصاد', meta: '۴ ساعت پیش' },
          ],
        },
        {
          key: 'economy',
          title: 'اقتصاد',
          slug: 'economy',
          layout: 'catalog',
          headline: 'اخبار و تحلیل‌های اقتصادی',
          subheadline: 'گزارش‌های بازار، تجارت و اقتصاد خانوار',
          items: [
            { id: 'ec-1', title: 'افزایش صادرات صنایع دانش‌بنیان در سه‌ماهه نخست', subtitle: 'توسعه بازارهای منطقه‌ای عامل اصلی رشد.', category: 'تجارت', meta: 'امروز' },
            { id: 'ec-2', title: 'راهکارهای تأمین مالی خرد برای کسب‌وکارهای کوچک', subtitle: 'نقش پلتفرم‌های جمع‌سپاری در اقتصاد دیجیتال.', category: 'بانک و مالی', meta: 'دیروز' },
          ],
        },
        {
          key: 'tech',
          title: 'فناوری',
          slug: 'tech',
          layout: 'catalog',
          headline: 'فناوری و نوآوری',
          subheadline: 'جدیدترین اخبار نرم‌افزار و هوش مصنوعی',
          items: [
            { id: 'tc-1', title: 'کاهش هزینه راه‌اندازی کسب‌وکار با ابزارهای سایت‌ساز', subtitle: 'ورود سریع‌تر فروشگاه‌های نوپا به بازار آنلاین.', category: 'وب', meta: 'امروز' },
          ],
        },
        {
          key: 'culture',
          title: 'فرهنگ و هنر',
          slug: 'culture',
          layout: 'catalog',
          headline: 'فرهنگ، کتاب و هنر',
          subheadline: 'معرفی آثار تازه و رویدادهای شهری',
          items: [
            { id: 'cl-1', title: 'مروری بر نمایشگاه‌های معماری معاصر تهران', subtitle: 'توجه به مصالح بومی و فضاهای عمومی.', category: 'معماری', meta: '۳ روز پیش' },
          ],
        },
        {
          key: 'editorial',
          title: 'تحریریه',
          slug: 'editorial',
          layout: 'about',
          headline: 'درباره تحریریه نگاه نو',
          subheadline: 'اصول حرفه‌ای روزنامه‌نگاری و راستی‌آزمایی منابع',
          body: 'پایگاه خبری نگاه نو با همکاری جمعی از روزنامه‌نگاران اقتصادی، فناوری و فرهنگی اداره می‌شود.',
        },
        {
          key: 'contact',
          title: 'تماس با ما',
          slug: 'contact',
          layout: 'contact',
          headline: 'ارتباط با تحریریه',
          subheadline: 'برای ارسال یادداشت یا گزارش‌های مردمی تماس بگیرید.',
          infoBlocks: [
            { title: 'ایمیل تحریریه', content: 'news@negaheno.ir', isMono: true },
            { title: 'تلفن دفتر مرکزی', content: '021-88774430', isMono: true },
          ],
        },
      ],
    },
  ];

  /* -------------------- Store Catalog for products.html -------------------- */
  var STORE_PRODUCTS = [
    {
      id: 'coat-beige',
      name: 'بارانی کلاسیک بژ',
      category: 'coats',
      categoryLabel: 'پالتو و بارانی',
      price: 3850000,
      description: 'پارچه کتان ضدآب مرغوب با آستر نخی، کمربند همرنگ و دوخت تمیز کارگاهی مناسب پاییز و زمستان.',
      sizes: ['۱', '۲', '۳', '۴'],
      image: 'assets/images/fashion_coat.jpg',
      meta: 'ارسال ۲۴ ساعته',
    },
    {
      id: 'knit-brick',
      name: 'بافت پشمی آجری',
      category: 'knitwear',
      categoryLabel: 'بافت و پلیور',
      price: 1920000,
      description: 'الیاف طبیعی مرینوس نرم و گرم با بافت درشت دستی و تن‌خور آزاد راحت برای استایل روزمره.',
      sizes: ['۱', '۲', '۳'],
      image: 'assets/images/fashion_knit.jpg',
      meta: 'موجود در انبار',
    },
    {
      id: 'autumn-look',
      name: 'ست پالتو و بافت پاییزی',
      category: 'coats',
      categoryLabel: 'پالتو و بارانی',
      price: 5450000,
      description: 'ترکیب هماهنگ پالتو کتان بژ همراه با پلیور پشمی کرم از کالکشن محدود پاییز ۱۴۰۵ گالری مهتاب.',
      sizes: ['۱', '۲', '۳'],
      image: 'assets/images/fashion_hero.jpg',
      meta: 'پیشنهاد ویژه فصل',
    },
    {
      id: 'linen-shirt',
      name: 'شومیز لینن استخوانی',
      category: 'basics',
      categoryLabel: 'شومیز و شلوار',
      price: 1280000,
      description: 'پارچه لینن شسته‌شده خنک و تنفس‌پذیر با دکمه‌های صدفی، مناسب لایه‌پوشی در تمام فصول.',
      sizes: ['۱', '۲', '۳', '۴'],
      swatchBg: 'linear-gradient(135deg, #f5f2eb 0%, #e7e1d5 100%)',
      swatchLabel: 'لینن طبیعی استخوانی',
      meta: 'موجود',
    },
    {
      id: 'wool-trouser',
      name: 'شلوار فوتر ذغالی',
      category: 'basics',
      categoryLabel: 'شومیز و شلوار',
      price: 2150000,
      description: 'برش راسته کلاسیک با کمر بلند و جیب‌های عمیق، دوخته‌شده از پارچه فوتر پشمی بدون پرزدهی.',
      sizes: ['۳۶', '۳۸', '۴۰', '۴۲'],
      swatchBg: 'linear-gradient(135deg, #3c3f42 0%, #242628 100%)',
      swatchLabel: 'فوتر پشمی ذغالی',
      swatchDark: true,
      meta: 'تعداد محدود',
    },
    {
      id: 'cashmere-cardigan',
      name: 'ژاکت دکمه‌دار قهوه‌ای',
      category: 'knitwear',
      categoryLabel: 'بافت و پلیور',
      price: 2380000,
      description: 'ژاکت گرم و سبک با یقه هفت و دکمه‌های چوبی طبیعی، ایده‌آل برای ترکیب با شومیز و بارانی.',
      sizes: ['۱', '۲', '۳'],
      swatchBg: 'linear-gradient(135deg, #8a664b 0%, #5e422f 100%)',
      swatchLabel: 'بافت مرینوس قهوه‌ای',
      swatchDark: true,
      meta: 'جدید',
    },
  ];

  /* -------------------- Storage Helpers -------------------- */
  function loadProjects() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY_PROJECTS);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {}
    return JSON.parse(JSON.stringify(INITIAL_PROJECTS));
  }

  function saveProjects(projects) {
    try {
      localStorage.setItem(STORAGE_KEY_PROJECTS, JSON.stringify(projects));
    } catch (e) {}
  }

  function loadCart() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY_CART);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {}
    return [];
  }

  function saveCart(cart) {
    try {
      localStorage.setItem(STORAGE_KEY_CART, JSON.stringify(cart));
    } catch (e) {}
  }

  /* -------------------- Smart Pure-JS Site Generator -------------------- */
  function createProjectFromPrompt(promptText) {
    var cleanPrompt = promptText.trim();
    var p = cleanPrompt.toLowerCase();
    var id = 'site-' + Date.now().toString(36);

    var category = 'custom';
    var name = 'وب‌سایت اختصاصی شما';
    var slug = 'my-site-' + Date.now().toString(36).slice(-4);
    var accent = 'crimson';
    var heroImage = '';
    var items = [];
    var catalogTitle = 'خدمات و معرفی';
    var catalogItems = [];

    if (/لباس|پوشاک|فروشگاه|مانتو|کیف|کفش|شاپ|shop|fashion/.test(p)) {
      category = 'shop';
      name = 'فروشگاه آنلاین نوا استایل';
      slug = 'nava-style-' + Date.now().toString(36).slice(-3);
      accent = 'crimson';
      heroImage = 'assets/images/fashion_hero.jpg';
      catalogTitle = 'محصولات';
      items = [
        { id: 'n1', title: 'بارانی کلاسیک بژ', subtitle: 'دوخت کارگاهی تهران', price: '۳,۸۵۰,۰۰۰ تومان', category: 'پالتو و بارانی', image: 'assets/images/fashion_coat.jpg' },
        { id: 'n2', title: 'بافت پشمی آجری', subtitle: 'الیاف طبیعی مرینوس', price: '۱,۹۲۰,۰۰۰ تومان', category: 'بافت و پلیور', image: 'assets/images/fashion_knit.jpg' },
      ];
      catalogItems = items.concat([
        { id: 'n3', title: 'شومیز لینن استخوانی', subtitle: 'خنک و روزمره', price: '۱,۲۸۰,۰۰۰ تومان', category: 'شومیز و پیراهن' },
        { id: 'n4', title: 'شلوار فوتر ذغالی', subtitle: 'برش راسته کلاسیک', price: '۲,۱۵۰,۰۰۰ تومان', category: 'شلوار' },
      ]);
    } else if (/خودرو|ماشین|نمایشگاه|موتور|car|auto/.test(p)) {
      category = 'auto';
      name = 'گالری خودروی آرسام';
      slug = 'arsam-auto-' + Date.now().toString(36).slice(-3);
      accent = 'slate';
      heroImage = 'assets/images/parsmotor_hero.jpg';
      catalogTitle = 'موجودی خودروها';
      items = [
        { id: 'c1', title: 'سدان برقی سری E', subtitle: 'مدل ۲۰۲۵ — کارکرد صفر', price: '۸,۹۰۰,۰۰۰,۰۰۰ تومان', category: 'سدان', image: 'assets/images/parsmotor_hero.jpg' },
        { id: 'c2', title: 'کراس‌اوور توربو AWD', subtitle: 'کارشناسی کامل بدنه و فنی', price: '۳,۶۵۰,۰۰۰,۰۰۰ تومان', category: 'شاسی‌بلند' },
      ];
      catalogItems = items;
    } else if (/رزومه|شخصی|پورتفولیو|نمونه‌کار|portfolio|resume/.test(p)) {
      category = 'portfolio';
      name = 'وب‌سایت شخصی و رزومه';
      slug = 'portfolio-' + Date.now().toString(36).slice(-3);
      accent = 'ocean';
      catalogTitle = 'نمونه‌کارها';
      items = [
        { id: 'r1', title: 'پروژه طراحی رابط کاربری فروشگاه', subtitle: 'افزایش نرخ تبدیل و سادگی خرید', category: 'UX / UI', meta: '۱۴۰۴' },
        { id: 'r2', title: 'پیاده‌سازی سیستم طراحی سازمانی', subtitle: 'استانداردسازی کامپوننت‌های فارسی', category: 'دیزاین سیستم', meta: '۱۴۰۳' },
      ];
      catalogItems = items;
    } else if (/خبر|مجله|بلاگ|مقاله|news|blog/.test(p)) {
      category = 'news';
      name = 'رسانه و پایگاه خبری سپهر';
      slug = 'sepehr-news-' + Date.now().toString(36).slice(-3);
      accent = 'ocean';
      catalogTitle = 'دسته‌بندی اخبار';
      items = [
        { id: 'nw1', title: 'گزارش ویژه: تحولات تازه فناوری و هوش مصنوعی', subtitle: 'نگاهی دقیق به فرصت‌های کسب‌وکارهای فارسی‌زبان.', category: 'فناوری', meta: 'امروز' },
        { id: 'nw2', title: 'تحلیل بازار و روندهای اقتصادی فصل جدید', subtitle: 'بررسی شاخص‌های کلیدی و پیش‌بینی کارشناسان.', category: 'اقتصاد', meta: '۲ ساعت پیش' },
      ];
      catalogItems = items;
    } else {
      category = 'corporate';
      name = 'مجموعه حرفه‌ای پارس‌آوا';
      slug = 'parsava-' + Date.now().toString(36).slice(-3);
      accent = 'ocean';
      catalogTitle = 'خدمات ما';
      items = [
        { id: 's1', title: 'مشاوره و برنامه‌ریزی تخصصی', subtitle: 'تحلیل دقیق نیازهای شما و ارائه نقشه راه اجرایی.', category: 'مشاوره', meta: 'پشتیبانی کامل' },
        { id: 's2', title: 'اجرای پروژه و تحویل تضمین‌شده', subtitle: 'همراهی تیم متخصص از طراحی تا استقرار نهایی.', category: 'اجرا', meta: 'گارانتی کیفیت' },
      ];
      catalogItems = items;
    }

    var project = {
      id: id,
      name: name,
      slug: sanitizeSlug(slug),
      url: 'https://' + sanitizeSlug(slug) + '.fazel1688.ir',
      description: cleanPrompt.length > 110 ? cleanPrompt.slice(0, 110) + '...' : cleanPrompt,
      prompt: cleanPrompt,
      status: 'draft',
      category: category,
      accentColor: accent,
      updatedAtLabel: 'همین الان',
      updatedAt: Date.now(),
      quickSuggestions: [
        { label: '+ بخش تخفیف ویژه', prompt: 'بخش تخفیف ویژه فصل را به صفحه اصلی اضافه کن' },
        { label: 'تغییر صفحه تماس با ما', prompt: 'ساعات کاری را در صفحه تماس با ما پررنگ‌تر کن' },
      ],
      messages: [
        { role: 'user', text: cleanPrompt },
        {
          role: 'assistant',
          title: 'ساخت سایت انجام شد',
          text: '۴ صفحه مستقل (صفحه اصلی، ' + catalogTitle + '، درباره ما و تماس با ما) بر اساس درخواست شما طراحی و به هم متصل شدند.',
        },
      ],
      pages: [
        {
          key: 'home',
          title: 'صفحه اصلی',
          slug: '',
          layout: 'home',
          headline: name,
          subheadline: cleanPrompt,
          ctaLabel: 'مشاهده ' + catalogTitle,
          ctaTargetPage: 'catalog',
          heroImage: heroImage || undefined,
          items: items,
        },
        {
          key: 'catalog',
          title: catalogTitle,
          slug: 'products',
          layout: 'catalog',
          headline: catalogTitle,
          subheadline: 'معرفی کامل موارد قابل ارائه با امکان ثبت درخواست مستقیم',
          items: catalogItems,
        },
        {
          key: 'about',
          title: 'درباره ما',
          slug: 'about',
          layout: 'about',
          headline: 'درباره ' + name,
          subheadline: 'تجربه حرفه‌ای، پاسخ‌گویی شفاف و تمرکز بر کیفیت',
          body: 'این وب‌سایت با ساختار چندصفحه‌ای، طراحی واکنش‌گرا و زبان فارسی راست‌به‌چپ برای پاسخ‌گویی سریع به نیازهای مخاطبان شما ساخته شده است.',
          infoBlocks: [
            { title: 'پاسخ‌گویی سریع', content: 'پشتیبانی مستقیم تلفنی و از طریق تلگرام.' },
            { title: 'تضمین کیفیت', content: 'ارائه خدمات و محصولات استاندارد با پشتیبانی پس از فروش.' },
          ],
        },
        {
          key: 'contact',
          title: 'تماس با ما',
          slug: 'contact',
          layout: 'contact',
          headline: 'تماس با ما',
          subheadline: 'برای مشاوره و ثبت سفارش از راه‌های زیر با ما در ارتباط باشید.',
          infoBlocks: [
            { title: 'نشانی دفتر', content: 'تهران، خیابان ولیعصر — همه‌روزه ۹ تا ۲۰' },
            { title: 'تلفن تماس', content: '021-88990011', isMono: true },
            { title: 'تلگرام', content: '@' + TELEGRAM_HANDLE, isMono: true },
          ],
        },
      ],
    };

    var projects = loadProjects();
    projects.unshift(project);
    saveProjects(projects);
    return project;
  }

  /* -------------------- Apply Natural-Language Edit in Studio -------------------- */
  function applyEditToProject(project, instruction) {
    var text = instruction.trim();
    var lower = text.toLowerCase();
    var summary = 'تغییر درخواستی («' + text + '») با موفقیت روی صفحات اعمال شد.';

    if (/تخفیف|پیشنهاد|فصل|بنر|اقساط|یادداشت/.test(lower)) {
      project.pages[0].promoBanner = {
        title: /اقساط/.test(lower)
          ? 'شرایط ویژه فروش اقساطی با تحویل فوری'
          : /یادداشت/.test(lower)
          ? 'یادداشت روز سردبیر'
          : 'تخفیف ویژه فصل — تا ۳۰٪ روی مدل‌های منتخب',
        subtitle: text,
      };
      summary = 'بنر ویژه در بالای صفحه اصلی اضافه شد و در پیش‌نمایش زنده نمایش داده می‌شود.';
    } else if (/ساعات کاری|تماس|شماره|آدرس|ایمیل/.test(lower)) {
      var contactPage = project.pages.find(function (p) {
        return p.key === 'contact' || p.layout === 'contact';
      });
      if (contactPage) {
        contactPage.infoBlocks = contactPage.infoBlocks || [];
        contactPage.infoBlocks.unshift({
          title: 'ساعات کاری به‌روزشده',
          content: 'شنبه تا پنج‌شنبه ۱۰ صبح تا ۲۱ شب · جمعه‌ها ۱۲ تا ۲۰',
        });
        summary = 'اطلاعات ساعات کاری به صفحه تماس با ما اضافه و برجسته شد.';
      }
    } else if (/آبی|اقیانوسی|blue/.test(lower)) {
      project.accentColor = 'ocean';
      summary = 'رنگ اصلی سایت به آبی اقیانوسی تغییر یافت.';
    } else if (/سبز|green/.test(lower)) {
      project.accentColor = 'forest';
      summary = 'رنگ اصلی سایت به سبز زمردی تغییر یافت.';
    } else if (/قرمز|زرشکی|red/.test(lower)) {
      project.accentColor = 'crimson';
      summary = 'رنگ اصلی سایت به قرمز زرشکی تغییر یافت.';
    } else if (/اضافه|جدید|محصول|مدل|خبر|پروژه/.test(lower)) {
      var catPage = project.pages.find(function (p) {
        return p.layout === 'catalog';
      }) || project.pages[0];
      catPage.items = catPage.items || [];
      catPage.items.unshift({
        id: 'new-' + Date.now().toString(36),
        title: text.slice(0, 48),
        subtitle: 'اضافه‌شده از طریق ویرایشگر هوشمند Fazel1688',
        price: project.category === 'shop' ? '۲,۴۵۰,۰۰۰ تومان' : undefined,
        category: 'جدید',
        meta: 'همین الان',
      });
      summary = 'مورد جدید با موفقیت به صفحه «' + catPage.title + '» اضافه شد.';
    } else {
      project.pages[0].subheadline = text;
    }

    project.updatedAt = Date.now();
    project.updatedAtLabel = 'همین الان';
    project.messages.push({ role: 'user', text: text });
    project.messages.push({
      role: 'assistant',
      title: 'تغییر اعمال شد',
      text: summary,
    });
    return summary;
  }

  /* -------------------- Standalone Multi-Page HTML Exporter -------------------- */
  function downloadProjectHtml(project) {
    var accent = ACCENT_MAP[project.accentColor] || ACCENT_MAP.crimson;
    var navBtns = project.pages
      .map(function (page, idx) {
        return (
          '<button type="button" class="nav-btn' +
          (idx === 0 ? ' active' : '') +
          '" data-page="' +
          escapeHtml(page.key) +
          '">' +
          escapeHtml(page.title) +
          '</button>'
        );
      })
      .join('');

    var sections = project.pages
      .map(function (page, idx) {
        var promo = page.promoBanner
          ? '<div class="promo"><strong>' +
            escapeHtml(page.promoBanner.title) +
            '</strong><p>' +
            escapeHtml(page.promoBanner.subtitle) +
            '</p></div>'
          : '';
        var items =
          page.items && page.items.length
            ? '<div class="grid">' +
              page.items
                .map(function (it) {
                  return (
                    '<article class="card"><h3>' +
                    escapeHtml(it.title) +
                    '</h3>' +
                    (it.subtitle ? '<p>' + escapeHtml(it.subtitle) + '</p>' : '') +
                    (it.price ? '<div class="price">' + escapeHtml(it.price) + '</div>' : '') +
                    '</article>'
                  );
                })
                .join('') +
              '</div>'
            : '';
        var info =
          page.infoBlocks && page.infoBlocks.length
            ? '<div class="grid">' +
              page.infoBlocks
                .map(function (b) {
                  return (
                    '<div class="card"><h4>' +
                    escapeHtml(b.title) +
                    '</h4><p' +
                    (b.isMono ? ' dir="ltr" style="font-family:monospace;text-align:right;color:#006399"' : '') +
                    '>' +
                    escapeHtml(b.content) +
                    '</p></div>'
                  );
                })
                .join('') +
              '</div>'
            : '';
        return (
          '<section id="p-' +
          escapeHtml(page.key) +
          '" class="page"' +
          (idx === 0 ? '' : ' hidden') +
          '>' +
          promo +
          '<div class="hero"><h2>' +
          escapeHtml(page.headline) +
          '</h2><p>' +
          escapeHtml(page.subheadline) +
          '</p></div>' +
          (page.body ? '<p class="prose">' + escapeHtml(page.body) + '</p>' : '') +
          items +
          info +
          '</section>'
        );
      })
      .join('');

    var html =
      '<!doctype html><html lang="fa" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<title>' +
      escapeHtml(project.name) +
      '</title><link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;600;700;800&display=swap" rel="stylesheet">' +
      '<style>*{box-sizing:border-box}body{margin:0;font-family:"Vazirmatn",sans-serif;background:#F9F9F9;color:#1A1C1C;line-height:1.7}' +
      'header{background:#fff;border-bottom:1px solid #E2E2E2;padding:16px 24px}.inner{max-width:1040px;margin:0 auto;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px}' +
      'nav{display:flex;gap:10px;flex-wrap:wrap}.nav-btn{border:none;background:none;font:inherit;font-weight:600;color:#454747;cursor:pointer;padding:6px 10px;border-radius:6px}.nav-btn.active{background:#F3F3F3;color:' +
      accent.primary +
      '}main{max-width:1040px;margin:0 auto;padding:32px 24px}.hero{background:#fff;border:1px solid #E2E2E2;border-radius:10px;padding:28px;margin-bottom:20px}' +
      '.promo{background:#E7F2FF;border:1px solid #B6D7F7;border-radius:8px;padding:14px 18px;margin-bottom:18px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px}' +
      '.card,.prose{background:#fff;border:1px solid #E2E2E2;border-radius:8px;padding:18px;margin-bottom:16px}.price{margin-top:8px;font-weight:700;color:' +
      accent.primary +
      '}footer{text-align:center;padding:24px;color:#666;font-size:13px;border-top:1px solid #E2E2E2;background:#fff}</style></head><body>' +
      '<header><div class="inner"><strong>' +
      escapeHtml(project.name) +
      '</strong><nav>' +
      navBtns +
      '</nav></div></header><main>' +
      sections +
      '</main><footer>ساخته‌شده با Fazel1688 · ' +
      escapeHtml(project.url) +
      '</footer><script>document.querySelectorAll(".nav-btn").forEach(function(b){b.addEventListener("click",function(){var k=b.dataset.page;document.querySelectorAll(".page").forEach(function(s){s.hidden=s.id!=="p-"+k});document.querySelectorAll(".nav-btn").forEach(function(x){x.classList.toggle("active",x===b)})})})</script></body></html>';

    var blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = (project.slug || 'fazel1688-site') + '.html';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('فایل HTML مستقل دانلود شد');
  }

  /* -------------------- Global Header Scroll & Mobile Menu -------------------- */
  function initShell() {
    var header = document.querySelector('.site-header');
    if (header) {
      window.addEventListener(
        'scroll',
        function () {
          header.classList.toggle('is-scrolled', window.scrollY > 8);
        },
        { passive: true }
      );
    }

    var menuBtn = document.getElementById('mobile-menu-toggle');
    var mobileNav = document.getElementById('mobile-drawer-nav');
    if (menuBtn && mobileNav) {
      menuBtn.addEventListener('click', function () {
        var isHidden = mobileNav.hidden;
        mobileNav.hidden = !isHidden;
        menuBtn.setAttribute('aria-expanded', String(isHidden));
      });
    }

    updateCartBadge();
  }

  function updateCartBadge() {
    var cart = loadCart();
    var totalQty = cart.reduce(function (sum, item) {
      return sum + (item.qty || 1);
    }, 0);
    document.querySelectorAll('[data-cart-count]').forEach(function (el) {
      el.textContent = toPersianDigits(totalQty);
    });
  }

  /* -------------------- Page 1: index.html (Start Prompt) -------------------- */
  function initStartPage() {
    var promptInput = document.getElementById('site-prompt-input');
    var buildBtn = document.getElementById('build-site-btn');
    var savedGrid = document.getElementById('home-saved-projects');
    var savedCount = document.getElementById('home-saved-count');

    document.querySelectorAll('.example-card').forEach(function (card) {
      card.addEventListener('click', function () {
        if (!promptInput) return;
        promptInput.value = card.getAttribute('data-prompt') || '';
        promptInput.focus();
      });
    });

    if (buildBtn && promptInput) {
      buildBtn.addEventListener('click', function () {
        var text = promptInput.value.trim();
        if (!text) {
          text = 'یک فروشگاه اینترنتی لباس با صفحه محصولات، دسته‌بندی پوشاک و تماس با ما بساز.';
          promptInput.value = text;
        }
        buildBtn.disabled = true;
        var label = buildBtn.querySelector('.btn-label');
        var icon = buildBtn.querySelector('.btn-icon-slot');
        if (label) label.textContent = 'در حال تحلیل و ساخت صفحات...';
        if (icon) icon.innerHTML = '<span class="spinner" aria-hidden="true"></span>';

        setTimeout(function () {
          var created = createProjectFromPrompt(text);
          window.location.href = 'studio.html?project=' + encodeURIComponent(created.id);
        }, 700);
      });
    }

    if (savedGrid) {
      var projects = loadProjects();
      if (savedCount) savedCount.textContent = toPersianDigits(projects.length);
      savedGrid.innerHTML = projects
        .slice(0, 2)
        .map(function (proj) {
          var isPub = proj.status === 'published';
          return (
            '<article class="mini-project-card">' +
            '<div style="display:flex;flex-direction:column;gap:4px;min-width:0">' +
            '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px">' +
            '<h3 style="font-size:16px;font-weight:600">' +
            escapeHtml(proj.name) +
            '</h3>' +
            '<span class="status-label ' +
            (isPub ? 'status-published' : 'status-draft') +
            '">· ' +
            (isPub ? 'منتشر شده' : 'پیش‌نویس') +
            '</span></div>' +
            (isPub
              ? '<span class="mono ltr-text truncate" style="color:var(--color-secondary)">' +
                escapeHtml(proj.url) +
                '</span>'
              : '<span class="section-subtitle tabular-nums">' +
                toPersianDigits(proj.pages.length) +
                ' صفحه مستقل آماده بررسی</span>') +
            '</div>' +
            '<a href="studio.html?project=' +
            encodeURIComponent(proj.id) +
            '" class="btn btn-soft">' +
            (isPub ? 'ویرایش و پیش‌نمایش' : 'ادامه ساخت') +
            '</a></article>'
          );
        })
        .join('');
    }
  }

  /* -------------------- Page 2: projects.html (My Sites) -------------------- */
  function initProjectsPage() {
    var grid = document.getElementById('projects-grid');
    var tabs = document.querySelectorAll('.filter-tab');
    var currentFilter = 'all';
    var confirmDeleteId = null;

    function updateCounts(projects) {
      var pub = projects.filter(function (p) { return p.status === 'published'; }).length;
      var draft = projects.filter(function (p) { return p.status === 'draft'; }).length;
      var allEl = document.getElementById('count-all');
      var pubEl = document.getElementById('count-published');
      var drEl = document.getElementById('count-draft');
      if (allEl) allEl.textContent = toPersianDigits(projects.length);
      if (pubEl) pubEl.textContent = toPersianDigits(pub);
      if (drEl) drEl.textContent = toPersianDigits(draft);
    }

    function render() {
      if (!grid) return;
      var projects = loadProjects();
      updateCounts(projects);
      var list = projects.filter(function (p) {
        return currentFilter === 'all' || p.status === currentFilter;
      });

      if (list.length === 0) {
        grid.innerHTML =
          '<div class="empty-state" style="grid-column:1/-1">' +
          '<h2 style="font-size:16px;font-weight:700">هیچ سایتی در این دسته‌بندی یافت نشد</h2>' +
          '<p class="page-subtitle">فیلتر را تغییر دهید یا یک سایت جدید بسازید.</p>' +
          '<a href="index.html" class="btn btn-primary">ساخت سایت جدید</a>' +
          '</div>';
        return;
      }

      grid.innerHTML = list
        .map(function (p) {
          var isPub = p.status === 'published';
          var openHref = p.livePageHref || 'studio.html?project=' + encodeURIComponent(p.id);
          return (
            '<article class="project-card" data-project-id="' +
            escapeHtml(p.id) +
            '">' +
            '<div class="project-card-body">' +
            '<div class="project-card-head">' +
            '<div>' +
            '<h2 class="project-card-title">' +
            escapeHtml(p.name) +
            '</h2>' +
            '<div class="project-meta tabular-nums">' +
            toPersianDigits(p.pages.length) +
            ' صفحه مستقل متصل · آخرین ویرایش: ' +
            escapeHtml(p.updatedAtLabel || 'امروز') +
            '</div></div>' +
            '<span class="status-label ' +
            (isPub ? 'status-published' : 'status-draft') +
            '">' +
            (isPub ? 'منتشر شده' : 'پیش‌نویس') +
            '</span></div>' +
            '<p class="project-desc">' +
            escapeHtml(p.description) +
            '</p>' +
            (isPub
              ? '<div class="url-bar-box">' +
                '<span class="mono ltr-text truncate">' +
                escapeHtml(p.url) +
                '</span>' +
                '<button type="button" class="btn btn-outline btn-sm copy-project-btn" data-url="' +
                escapeHtml(p.url) +
                '">' +
                '<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>' +
                '<span>کپی لینک</span></button></div>'
              : '<div class="draft-hint-box">' +
                '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>' +
                '<span>هنوز منتشر نشده؛ پس از تأیید پیش‌نمایش لینک اختصاصی دریافت می‌کنید</span></div>') +
            '</div>' +
            '<footer class="project-card-footer">' +
            '<div class="footer-actions-group">' +
            '<a href="studio.html?project=' +
            encodeURIComponent(p.id) +
            '" class="btn btn-outline">' +
            (isPub ? 'ویرایش و پیش‌نمایش' : 'ادامه ساخت') +
            '</a>' +
            (confirmDeleteId === p.id
              ? '<button type="button" class="btn btn-danger btn-sm confirm-delete-btn" data-id="' +
                escapeHtml(p.id) +
                '">تأیید حذف</button>' +
                '<button type="button" class="btn btn-outline btn-sm cancel-delete-btn">انصراف</button>'
              : '<button type="button" class="btn-icon btn-icon-danger delete-project-btn" data-id="' +
                escapeHtml(p.id) +
                '" aria-label="حذف ' +
                escapeHtml(p.name) +
                '"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg></button>') +
            '</div>' +
            (isPub
              ? '<a href="' +
                escapeHtml(openHref) +
                '" class="btn btn-secondary">' +
                '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>' +
                '<span>باز کردن در مرورگر</span></a>'
              : '<button type="button" class="btn btn-primary publish-project-btn" data-id="' +
                escapeHtml(p.id) +
                '">' +
                '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z"/></svg>' +
                '<span>انتشار سایت من</span></button>') +
            '</footer></article>'
          );
        })
        .join('');

      grid.querySelectorAll('.copy-project-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var url = btn.getAttribute('data-url') || '';
          copyText(url, function () {
            var span = btn.querySelector('span');
            if (span) {
              span.textContent = 'کپی شد!';
              setTimeout(function () { span.textContent = 'کپی لینک'; }, 1600);
            }
            showToast('لینک سایت کپی شد');
          });
        });
      });

      grid.querySelectorAll('.publish-project-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-id');
          var all = loadProjects();
          var target = all.find(function (p) { return p.id === id; });
          if (target) {
            target.status = 'published';
            target.updatedAtLabel = 'همین الان';
            saveProjects(all);
            render();
            showToast('سایت «' + target.name + '» منتشر شد');
          }
        });
      });

      grid.querySelectorAll('.delete-project-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          confirmDeleteId = btn.getAttribute('data-id');
          render();
        });
      });

      grid.querySelectorAll('.cancel-delete-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          confirmDeleteId = null;
          render();
        });
      });

      grid.querySelectorAll('.confirm-delete-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-id');
          var remaining = loadProjects().filter(function (p) { return p.id !== id; });
          saveProjects(remaining);
          confirmDeleteId = null;
          render();
          showToast('پروژه حذف شد');
        });
      });
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        currentFilter = tab.getAttribute('data-filter') || 'all';
        tabs.forEach(function (t) {
          t.setAttribute('aria-selected', String(t === tab));
        });
        render();
      });
    });

    render();
  }

  /* -------------------- Page 3: studio.html (Live Preview & Publish) -------------------- */
  function initStudioPage() {
    var params = new URLSearchParams(window.location.search);
    var requestedId = params.get('project');
    var projects = loadProjects();
    var project =
      projects.find(function (p) { return p.id === requestedId; }) || projects[0];
    if (!project) return;

    var activePageKey = project.pages[0] ? project.pages[0].key : 'home';

    var headerTitle = document.getElementById('studio-project-title');
    var pageCountBadge = document.getElementById('studio-page-count');
    var topTabs = document.getElementById('studio-page-tabs');
    var chatHistory = document.getElementById('studio-chat-history');
    var quickChips = document.getElementById('studio-quick-chips');
    var editInput = document.getElementById('edit-prompt-input');
    var applyEditBtn = document.getElementById('apply-edit-btn');
    var urlBar = document.getElementById('preview-url-bar');
    var previewBrand = document.getElementById('preview-site-brand');
    var previewNav = document.getElementById('preview-site-nav');
    var previewRoot = document.getElementById('preview-page-root');
    var previewFooterName = document.getElementById('preview-footer-name');
    var previewFooterHost = document.getElementById('preview-footer-host');
    var publishBtn = document.getElementById('publish-site-btn');
    var downloadBtn = document.getElementById('download-html-btn');
    var modal = document.getElementById('publish-modal');
    var modalLink = document.getElementById('published-link-text');
    var modalCopyBtn = document.getElementById('copy-link-btn');
    var modalCloseBtn = document.getElementById('close-modal-btn');
    var modalDownloadBtn = document.getElementById('modal-download-btn');
    var modalOpenBtn = document.getElementById('modal-open-site-btn');

    function persistProject() {
      var all = loadProjects();
      var idx = all.findIndex(function (p) { return p.id === project.id; });
      if (idx >= 0) all[idx] = project;
      else all.unshift(project);
      saveProjects(all);
    }

    function applyAccentCss() {
      var a = ACCENT_MAP[project.accentColor] || ACCENT_MAP.crimson;
      document.documentElement.style.setProperty('--site-accent', a.primary);
      document.documentElement.style.setProperty('--site-accent-hover', a.hover);
      document.documentElement.style.setProperty('--site-accent-soft', a.soft);
    }

    function renderChat() {
      if (!chatHistory) return;
      chatHistory.innerHTML = (project.messages || [])
        .map(function (m) {
          if (m.role === 'user') {
            return (
              '<div class="chat-bubble-user">' +
              '<span class="chat-role-label">درخواست شما:</span>' +
              '<p class="chat-text">' +
              escapeHtml(m.text) +
              '</p></div>'
            );
          }
          return (
            '<div class="chat-bubble-ai">' +
            '<div class="chat-ai-label">' +
            '<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>' +
            '<span>' +
            escapeHtml(m.title || 'انجام شد') +
            '</span></div>' +
            '<p class="chat-text">' +
            escapeHtml(m.text) +
            '</p></div>'
          );
        })
        .join('');
      chatHistory.scrollTop = chatHistory.scrollHeight;
    }

    function renderPreview() {
      applyAccentCss();
      if (headerTitle) headerTitle.textContent = project.name;
      if (pageCountBadge) pageCountBadge.textContent = toPersianDigits(project.pages.length) + ' صفحه متصل';
      if (previewBrand) previewBrand.textContent = project.name;
      if (previewFooterName) previewFooterName.textContent = project.name;
      if (previewFooterHost) previewFooterHost.textContent = project.slug + '.fazel1688.ir';

      var page = project.pages.find(function (p) { return p.key === activePageKey; }) || project.pages[0];
      if (!page) return;
      activePageKey = page.key;

      if (urlBar) {
        urlBar.textContent = project.slug + '.fazel1688.ir/' + (page.slug || '');
      }

      if (topTabs) {
        topTabs.innerHTML = project.pages
          .map(function (p) {
            return (
              '<button type="button" role="tab" class="tab-btn" data-page="' +
              escapeHtml(p.key) +
              '" aria-selected="' +
              String(p.key === activePageKey) +
              '">' +
              escapeHtml(p.title) +
              '</button>'
            );
          })
          .join('');
        topTabs.querySelectorAll('.tab-btn').forEach(function (b) {
          b.addEventListener('click', function () {
            activePageKey = b.getAttribute('data-page');
            renderPreview();
          });
        });
      }

      if (previewNav) {
        previewNav.innerHTML = project.pages
          .map(function (p) {
            return (
              '<button type="button" class="preview-nav-btn' +
              (p.key === activePageKey ? ' is-active' : '') +
              '" data-page="' +
              escapeHtml(p.key) +
              '">' +
              escapeHtml(p.title) +
              '</button>'
            );
          })
          .join('');
        previewNav.querySelectorAll('.preview-nav-btn').forEach(function (b) {
          b.addEventListener('click', function () {
            activePageKey = b.getAttribute('data-page');
            renderPreview();
          });
        });
      }

      if (!previewRoot) return;
      var html = '';

      if (page.promoBanner) {
        html +=
          '<div class="preview-promo">' +
          '<strong>' +
          escapeHtml(page.promoBanner.title) +
          '</strong>' +
          '<p>' +
          escapeHtml(page.promoBanner.subtitle) +
          '</p></div>';
      }

      if (page.layout === 'home') {
        html +=
          '<div class="preview-hero' +
          (page.heroImage ? '' : ' no-image') +
          '">' +
          '<div class="preview-hero-copy">' +
          '<h3 class="preview-hero-title">' +
          escapeHtml(page.headline) +
          '</h3>' +
          '<p class="preview-hero-desc">' +
          escapeHtml(page.subheadline) +
          '</p>' +
          (page.ctaLabel && page.ctaTargetPage
            ? '<button type="button" class="preview-cta" data-jump="' +
              escapeHtml(page.ctaTargetPage) +
              '">' +
              escapeHtml(page.ctaLabel) +
              '</button>'
            : '') +
          '</div>' +
          (page.heroImage
            ? '<img src="' +
              escapeHtml(page.heroImage) +
              '" alt="' +
              escapeHtml(page.headline) +
              '" class="preview-hero-img">'
            : '') +
          '</div>';

        if (page.items && page.items.length) {
          html +=
            '<div class="preview-items-grid">' +
            page.items
              .map(function (it) {
                return (
                  '<article class="preview-item-row">' +
                  (it.image
                    ? '<img src="' +
                      escapeHtml(it.image) +
                      '" alt="' +
                      escapeHtml(it.title) +
                      '" class="preview-item-thumb">'
                    : '') +
                  '<div style="display:flex;flex-direction:column;gap:4px;min-width:0">' +
                  '<h4 style="font-size:16px;font-weight:600">' +
                  escapeHtml(it.title) +
                  '</h4>' +
                  (it.price
                    ? '<span class="preview-item-price">' + escapeHtml(it.price) + '</span>'
                    : it.subtitle
                    ? '<span class="section-subtitle">' + escapeHtml(it.subtitle) + '</span>'
                    : '') +
                  '</div></article>'
                );
              })
              .join('') +
            '</div>';
        }
      } else if (page.layout === 'catalog') {
        html +=
          '<div style="display:flex;justify-content:space-between;align-items:flex-end;gap:12px;flex-wrap:wrap">' +
          '<div><h3 style="font-size:22px;font-weight:700">' +
          escapeHtml(page.headline) +
          '</h3><p class="preview-hero-desc">' +
          escapeHtml(page.subheadline) +
          '</p></div>' +
          '<span class="section-subtitle tabular-nums">' +
          toPersianDigits((page.items || []).length) +
          ' مورد موجود</span></div>' +
          '<div class="preview-items-grid">' +
          (page.items || [])
            .map(function (it) {
              return (
                '<article class="preview-item-card">' +
                '<div style="display:flex;flex-direction:column;gap:8px">' +
                (it.image
                  ? '<img src="' +
                    escapeHtml(it.image) +
                    '" alt="' +
                    escapeHtml(it.title) +
                    '" class="preview-item-card-img">'
                  : '') +
                (it.category || it.meta
                  ? '<span class="section-subtitle">' +
                    escapeHtml([it.category, it.meta].filter(Boolean).join(' · ')) +
                    '</span>'
                  : '') +
                '<h4 style="font-size:16px;font-weight:600">' +
                escapeHtml(it.title) +
                '</h4>' +
                (it.subtitle
                  ? '<p class="preview-hero-desc">' + escapeHtml(it.subtitle) + '</p>'
                  : '') +
                '</div>' +
                (it.price
                  ? '<span class="preview-item-price">' + escapeHtml(it.price) + '</span>'
                  : '') +
                '</article>'
              );
            })
            .join('') +
          '</div>';
      } else if (page.layout === 'about') {
        html +=
          '<h3 style="font-size:22px;font-weight:700">' +
          escapeHtml(page.headline) +
          '</h3>' +
          '<p class="preview-hero-desc" style="font-size:16px;line-height:28px;max-width:65ch">' +
          escapeHtml(page.body || page.subheadline) +
          '</p>';
        if (page.infoBlocks && page.infoBlocks.length) {
          html +=
            '<div class="preview-info-grid">' +
            page.infoBlocks
              .map(function (b) {
                return (
                  '<div class="preview-info-card"><strong>' +
                  escapeHtml(b.title) +
                  '</strong><span class="preview-hero-desc">' +
                  escapeHtml(b.content) +
                  '</span></div>'
                );
              })
              .join('') +
            '</div>';
        }
      } else if (page.layout === 'contact') {
        html +=
          '<h3 style="font-size:22px;font-weight:700">' +
          escapeHtml(page.headline) +
          '</h3>' +
          '<p class="preview-hero-desc">' +
          escapeHtml(page.subheadline) +
          '</p>' +
          '<div class="preview-info-grid">' +
          (page.infoBlocks || [])
            .map(function (b) {
              return (
                '<div class="preview-info-card"><strong>' +
                escapeHtml(b.title) +
                '</strong><span class="' +
                (b.isMono ? 'mono ltr-text' : 'preview-hero-desc') +
                '"' +
                (b.isMono ? ' style="color:var(--color-secondary)"' : '') +
                '>' +
                escapeHtml(b.content) +
                '</span></div>'
              );
            })
            .join('') +
          '</div>';
      }

      previewRoot.innerHTML = html;
      previewRoot.querySelectorAll('[data-jump]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activePageKey = btn.getAttribute('data-jump');
          renderPreview();
        });
      });
    }

    if (quickChips) {
      quickChips.innerHTML = (project.quickSuggestions || [])
        .map(function (s) {
          return (
            '<button type="button" class="quick-chip" data-edit="' +
            escapeHtml(s.prompt) +
            '">' +
            escapeHtml(s.label) +
            '</button>'
          );
        })
        .join('');
      quickChips.querySelectorAll('.quick-chip').forEach(function (chip) {
        chip.addEventListener('click', function () {
          if (!editInput) return;
          editInput.value = chip.getAttribute('data-edit') || '';
          editInput.focus();
        });
      });
    }

    if (applyEditBtn && editInput) {
      applyEditBtn.addEventListener('click', function () {
        var val = editInput.value.trim();
        if (!val) return;
        applyEditToProject(project, val);
        persistProject();
        editInput.value = '';
        renderChat();
        renderPreview();
        showToast('تغییر در پیش‌نمایش اعمال شد');
      });
    }

    if (downloadBtn) {
      downloadBtn.addEventListener('click', function () {
        downloadProjectHtml(project);
      });
    }

    if (publishBtn && modal) {
      publishBtn.addEventListener('click', function () {
        project.status = 'published';
        project.updatedAtLabel = 'همین الان';
        persistProject();
        if (modalLink) modalLink.textContent = project.url;
        if (modalOpenBtn) {
          modalOpenBtn.setAttribute('href', project.livePageHref || 'products.html');
        }
        modal.hidden = false;
      });
    }

    if (modalCloseBtn && modal) {
      modalCloseBtn.addEventListener('click', function () {
        modal.hidden = true;
      });
    }

    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) modal.hidden = true;
      });
    }

    if (modalCopyBtn) {
      modalCopyBtn.addEventListener('click', function () {
        copyText(project.url, function () {
          var s = modalCopyBtn.querySelector('span');
          if (s) {
            s.textContent = 'لینک کپی شد!';
            setTimeout(function () { s.textContent = 'کپی لینک'; }, 1600);
          }
          showToast('لینک اختصاصی کپی شد');
        });
      });
    }

    if (modalDownloadBtn) {
      modalDownloadBtn.addEventListener('click', function () {
        downloadProjectHtml(project);
      });
    }

    renderChat();
    renderPreview();
  }

  /* -------------------- Page 4: products.html (Storefront + Telegram Cart) -------------------- */
  function initProductsPage() {
    var grid = document.getElementById('catalog-grid');
    var tabs = document.querySelectorAll('.catalog-filter-tab');
    var openCartBtn = document.getElementById('open-cart-btn');
    var cartDrawer = document.getElementById('cart-drawer');
    var closeCartBtn = document.getElementById('close-cart-btn');
    var cartList = document.getElementById('cart-items-list');
    var cartTotalEl = document.getElementById('cart-total-amount');
    var orderName = document.getElementById('order-name');
    var orderPhone = document.getElementById('order-phone');
    var orderAddress = document.getElementById('order-address');
    var telegramBtn = document.getElementById('send-telegram-order');
    var copyOrderBtn = document.getElementById('copy-order-text');

    var activeCategory = 'all';
    var selectedSizes = {};

    STORE_PRODUCTS.forEach(function (p) {
      selectedSizes[p.id] = p.sizes[0];
    });

    function renderCatalog() {
      if (!grid) return;
      var filtered = STORE_PRODUCTS.filter(function (p) {
        return activeCategory === 'all' || p.category === activeCategory;
      });

      grid.innerHTML = filtered
        .map(function (p) {
          var media = p.image
            ? '<img src="' + escapeHtml(p.image) + '" alt="' + escapeHtml(p.name) + '">'
            : '<div class="product-swatch" style="background:' +
              p.swatchBg +
              ';color:' +
              (p.swatchDark ? '#ffffff' : '#1a1c1c') +
              '">' +
              '<strong style="font-size:15px">' +
              escapeHtml(p.swatchLabel) +
              '</strong>' +
              '<span style="font-size:12px;opacity:0.8">' +
              escapeHtml(p.categoryLabel) +
              '</span></div>';

          var sizesHtml = p.sizes
            .map(function (sz) {
              var active = selectedSizes[p.id] === sz;
              return (
                '<button type="button" class="size-btn' +
                (active ? ' is-active' : '') +
                '" data-product="' +
                escapeHtml(p.id) +
                '" data-size="' +
                escapeHtml(sz) +
                '">' +
                escapeHtml(sz) +
                '</button>'
              );
            })
            .join('');

          return (
            '<article class="product-card reveal">' +
            '<div class="product-media">' +
            media +
            '</div>' +
            '<div class="product-body">' +
            '<span class="product-meta">' +
            escapeHtml(p.categoryLabel) +
            ' · ' +
            escapeHtml(p.meta) +
            '</span>' +
            '<h3 class="product-title">' +
            escapeHtml(p.name) +
            '</h3>' +
            '<p class="product-desc">' +
            escapeHtml(p.description) +
            '</p></div>' +
            '<div class="product-footer">' +
            '<div class="product-price-row">' +
            '<span class="product-price">' +
            formatToman(p.price) +
            '</span>' +
            '<div class="size-selector" aria-label="انتخاب سایز">' +
            sizesHtml +
            '</div></div>' +
            '<button type="button" class="btn btn-primary btn-full add-to-cart-btn" data-id="' +
            escapeHtml(p.id) +
            '">افزودن به سبد خرید</button>' +
            '</div></article>'
          );
        })
        .join('');

      grid.querySelectorAll('.size-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var pid = btn.getAttribute('data-product');
          selectedSizes[pid] = btn.getAttribute('data-size');
          renderCatalog();
        });
      });

      grid.querySelectorAll('.add-to-cart-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var pid = btn.getAttribute('data-id');
          var product = STORE_PRODUCTS.find(function (x) { return x.id === pid; });
          if (!product) return;
          var size = selectedSizes[pid] || product.sizes[0];
          var cart = loadCart();
          var existing = cart.find(function (c) { return c.id === pid && c.size === size; });
          if (existing) existing.qty += 1;
          else cart.push({ id: pid, name: product.name, price: product.price, size: size, qty: 1 });
          saveCart(cart);
          updateCartBadge();
          renderCart();
          showToast('«' + product.name + '» به سبد اضافه شد');
        });
      });
    }

    function buildOrderMessage() {
      var cart = loadCart();
      if (cart.length === 0) return '';
      var lines = ['سفارش جدید از فروشگاه مهتاب (Fazel1688):', ''];
      var total = 0;
      cart.forEach(function (item, i) {
        var sub = item.price * item.qty;
        total += sub;
        lines.push(
          toPersianDigits(i + 1) +
            '. ' +
            item.name +
            ' | سایز: ' +
            item.size +
            ' | تعداد: ' +
            toPersianDigits(item.qty) +
            ' | ' +
            formatToman(sub)
        );
      });
      lines.push('');
      lines.push('مبلغ کل: ' + formatToman(total));
      if (orderName && orderName.value.trim()) lines.push('نام مشتری: ' + orderName.value.trim());
      if (orderPhone && orderPhone.value.trim()) lines.push('شماره تماس: ' + orderPhone.value.trim());
      if (orderAddress && orderAddress.value.trim()) lines.push('نشانی ارسال: ' + orderAddress.value.trim());
      return lines.join('\n');
    }

    function updateTelegramHref() {
      if (!telegramBtn) return;
      var msg = buildOrderMessage();
      var cart = loadCart();
      if (cart.length === 0) {
        telegramBtn.setAttribute('href', 'https://t.me/' + TELEGRAM_HANDLE);
        telegramBtn.classList.add('is-empty');
      } else {
        telegramBtn.setAttribute(
          'href',
          'https://t.me/' + TELEGRAM_HANDLE + '?text=' + encodeURIComponent(msg)
        );
        telegramBtn.classList.remove('is-empty');
      }
    }

    function renderCart() {
      if (!cartList || !cartTotalEl) return;
      var cart = loadCart();
      if (cart.length === 0) {
        cartList.innerHTML =
          '<p class="page-subtitle" style="text-align:center;padding:28px 0">سبد خرید شما در حال حاضر خالی است.</p>';
        cartTotalEl.textContent = formatToman(0);
        updateTelegramHref();
        return;
      }

      var total = 0;
      cartList.innerHTML = cart
        .map(function (item, idx) {
          total += item.price * item.qty;
          return (
            '<div class="cart-item">' +
            '<div style="display:flex;flex-direction:column;gap:2px;min-width:0">' +
            '<strong style="font-size:14px">' +
            escapeHtml(item.name) +
            '</strong>' +
            '<span class="section-subtitle">سایز ' +
            escapeHtml(item.size) +
            ' · ' +
            formatToman(item.price) +
            '</span></div>' +
            '<div class="qty-controls">' +
            '<button type="button" class="qty-btn qty-inc" data-idx="' + idx + '" aria-label="افزایش">+</button>' +
            '<span class="tabular-nums" style="min-width:18px;text-align:center;font-weight:600">' +
            toPersianDigits(item.qty) +
            '</span>' +
            '<button type="button" class="qty-btn qty-dec" data-idx="' + idx + '" aria-label="کاهش">-</button>' +
            '</div></div>'
          );
        })
        .join('');

      cartTotalEl.textContent = formatToman(total);
      updateTelegramHref();

      cartList.querySelectorAll('.qty-inc').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var c = loadCart();
          var i = Number(btn.getAttribute('data-idx'));
          if (c[i]) {
            c[i].qty += 1;
            saveCart(c);
            updateCartBadge();
            renderCart();
          }
        });
      });

      cartList.querySelectorAll('.qty-dec').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var c = loadCart();
          var i = Number(btn.getAttribute('data-idx'));
          if (c[i]) {
            c[i].qty -= 1;
            if (c[i].qty <= 0) c.splice(i, 1);
            saveCart(c);
            updateCartBadge();
            renderCart();
          }
        });
      });
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        activeCategory = tab.getAttribute('data-category') || 'all';
        tabs.forEach(function (t) {
          t.setAttribute('aria-selected', String(t === tab));
        });
        renderCatalog();
      });
    });

    if (openCartBtn && cartDrawer) {
      openCartBtn.addEventListener('click', function () {
        renderCart();
        cartDrawer.hidden = false;
      });
    }

    if (closeCartBtn && cartDrawer) {
      closeCartBtn.addEventListener('click', function () {
        cartDrawer.hidden = true;
      });
    }

    if (cartDrawer) {
      cartDrawer.addEventListener('click', function (e) {
        if (e.target === cartDrawer) cartDrawer.hidden = true;
      });
    }

    [orderName, orderPhone, orderAddress].forEach(function (input) {
      if (input) input.addEventListener('input', updateTelegramHref);
    });

    if (copyOrderBtn) {
      copyOrderBtn.addEventListener('click', function () {
        var msg = buildOrderMessage();
        if (!msg) {
          showToast('ابتدا محصولی به سبد خرید اضافه کنید');
          return;
        }
        copyText(msg, function () {
          showToast('متن سفارش کپی شد؛ آماده ارسال در تلگرام');
        });
      });
    }

    renderCatalog();
    renderCart();
  }

  /* -------------------- Page 5: contact.html (Direct Telegram Form) -------------------- */
  function initContactPage() {
    var form = document.getElementById('contact-telegram-form');
    var resultBox = document.getElementById('contact-result-box');
    var tgLink = document.getElementById('contact-telegram-link');
    var copyBtn = document.getElementById('contact-copy-btn');
    var lastText = '';

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = document.getElementById('c-name').value.trim();
        var phone = document.getElementById('c-phone').value.trim();
        var topic = document.getElementById('c-topic').value;
        var msg = document.getElementById('c-message').value.trim();
        if (!name || !msg) return;

        lastText =
          'پیام جدید از صفحه تماس Fazel1688:\n' +
          'موضوع: ' + topic + '\n' +
          'نام: ' + name + '\n' +
          (phone ? 'تماس: ' + phone + '\n' : '') +
          'متن پیام: ' + msg;

        if (tgLink) {
          tgLink.setAttribute(
            'href',
            'https://t.me/' + TELEGRAM_HANDLE + '?text=' + encodeURIComponent(lastText)
          );
        }
        if (resultBox) resultBox.hidden = false;
        showToast('پیام آماده ارسال در تلگرام است');
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        if (!lastText) return;
        copyText(lastText, function () {
          showToast('متن پیام کپی شد');
        });
      });
    }
  }

  /* -------------------- Boot -------------------- */
  document.addEventListener('DOMContentLoaded', function () {
    initShell();
    var page = document.body.getAttribute('data-page');
    if (page === 'start') initStartPage();
    else if (page === 'projects') initProjectsPage();
    else if (page === 'studio') initStudioPage();
    else if (page === 'products') initProductsPage();
    else if (page === 'contact') initContactPage();
  });
})();
