'use strict';
/* ═══════════════════════════════════════════════════════
   FELINEX V4 — Complete Application Logic
   Static · Vanilla JS · LocalStorage · Multilingual
═══════════════════════════════════════════════════════ */

const TRANSLATIONS = {
  en: {
    nav_videos: 'Videos', nav_gallery: 'Gallery', nav_encyclopedia: 'Encyclopedia', nav_shop: 'Shop', nav_quiz: 'Quiz', nav_arcade: 'Arcade', nav_community: 'Community', nav_signin: 'Sign In', nav_logout: 'Log Out',
    hero_badge: 'V4.0 — All Systems Operational', hero_sub: 'YouTube · Spotify · Netflix · Pinterest · Discord — for cat lovers worldwide.', hero_explore: 'Explore Now', hero_radio: '▶ Play Radio', hero_members: 'Members', hero_catvideos: 'Cat Videos', hero_breeds: 'Breeds', hero_satisfaction: 'Purr Satisfaction',
    videos_badge: 'Now Trending', videos_title1: 'Viral', videos_title2: 'Content',
    gallery_badge: 'Pinterest Style', gallery_title1: 'Visual', gallery_title2: 'Gallery', gallery_sub: 'Click any photo to expand · Sign in to save favorites.',
    enc_badge: 'Felinex Knowledge Base', enc_title1: 'Cat', enc_title2: 'Encyclopedia', enc_breeds: 'Top Breeds', enc_facts: 'Did You Know?',
    shop_badge: 'Felinex Store', shop_title1: 'Premium', shop_title2: 'Cat Shop', shop_sub: 'Curated products for your royalty. Sign in to save cart.',
    cat_all: 'All', cat_food: 'Food', cat_toys: 'Toys', cat_beds: 'Beds & Houses', cat_tech: 'Tech', shop_price: 'Price',
    quiz_badge: 'Interactive', quiz_title1: 'Cat IQ', quiz_title2: 'Quiz', quiz_sub: '8 questions. Prove your feline knowledge.', quiz_start: '🧠 Start Quiz',
    arc_badge: 'Play & Win', arc_title1: 'Arcade', arc_title2: 'Zone', arc_start: '▶ Start', arc_stop: '⏹ Stop', arc_restart: '↺ Restart', arc_press: 'Press Start to Play', arc_score: 'Score',
    cloud_not_connected: 'Not Connected', cloud_guest: 'Guest User', cloud_signin_sub: 'Sign in to sync your data.', cloud_favs: '☁️ Saved Favorites', cloud_sync: 'Local Cloud Sync', cloud_pro: 'Felinex Pro', cloud_pro_sub: 'Unlimited saves · 8K streams · Exclusive drops', cloud_upgrade: 'Upgrade',
    contact_badge: 'Connect With Us', contact_title1: 'Community', contact_title2: 'Hub', contact_sub: 'Join 2.4M cat lovers across every platform.', contact_discord: 'Join our Discord server', contact_telegram: 'Get daily cat content', contact_instagram: 'Premium cat photos daily', contact_youtube: 'Watch our latest videos', contact_msg: 'Send Us a Message 📧', contact_send: 'Send Message 🐾', contact_email: 'Email Support', contact_email_sub: 'Response within 24 hours', contact_global: 'Global Community', contact_global_sub: 'Cat lovers across 120+ countries united on one platform.', contact_creators: 'Content Creators', contact_creators_sub: 'Partner with Felinex to grow your cat channel to millions.', contact_form_name: 'Your Name', contact_form_msg: 'Your message...',
    cart_title: '🛒 Your Cart', cart_total: 'Total:', cart_checkout: 'Checkout', cart_continue: 'Continue Shopping', cart_empty: 'Your cart is empty', cart_empty_sub: 'Add items from the shop above!',
    login_title: 'Join Felinex', login_sub: 'Enter your email to access your dashboard, save favorites, and shop.', login_btn: 'Access Felinex 🐾', login_pass: 'Password',
    chat_hi: 'Hi! 🐾 Ask me: <strong>facts</strong>, <strong>food</strong>, <strong>breeds</strong>, <strong>health</strong>, <strong>sleep</strong>, <strong>quiz</strong>, or <strong>game</strong>!', chat_placeholder: 'Ask FeliBot...',
    footer_desc: 'The ultimate futuristic entertainment ecosystem for cat lovers worldwide. V4.0', footer_platform: 'Platform', footer_learn: 'Learn', footer_rights: '© 2026 Felinex V4. All rights reserved. 🐾', footer_made: 'Made with ❤️ for cats worldwide',
    video_comment: '💬 Comments', buy_btn: 'Add to Cart', cart_empty_text: 'Your cart is empty', cart_empty_subtext: 'Add items from the shop above!', comment_placeholder: 'Write a comment...', comment_post: 'Post', comment_posted: 'Comment posted! 💬', login_req_like: '🔐 Sign in to like videos', login_req_cart: '🔐 Sign in to add items to cart', added_to_cart: '🛒 Added to cart!', order_placed: '🎉 Order placed! (Demo mode)', fill_fields: '⚠️ Please fill all fields', msg_sent: '✅ Message sent! We\'ll reply soon 🐾', invalid_email: '⚠️ Please enter a valid email', logout_msg: '👋 Logged out. See you soon!',
    auth_signin: 'Sign In', auth_register: 'Register', auth_create: 'Create Account', auth_user: 'Username', auth_email: 'Email', auth_pass: 'Password', auth_show_pass: 'Show Password', auth_google: 'Continue with Google', auth_facebook: 'Continue with Facebook', auth_pic: 'Profile Picture', auth_upload: 'Click to upload', auth_logout: 'Logout', auth_edit: 'Edit Profile', auth_save: 'Save Changes', auth_not_found: 'Account not found', auth_incorrect: 'Incorrect email or password', auth_reg_success: 'Registration successful', auth_login_success: 'Login successful', code: 'EN', flag: '🇺🇸'
  },
  uz: {
    nav_videos: 'Videolar', nav_gallery: 'Galereya', nav_encyclopedia: 'Ensiklopediya', nav_shop: 'Do\'kon', nav_quiz: 'Viktorina', nav_arcade: 'O\'yinlar', nav_community: 'Hamjamiyat', nav_signin: 'Kirish', nav_logout: 'Chiqish',
    hero_badge: 'V4.0 — Barcha Tizimlar Ishlamoqda', hero_sub: 'YouTube · Spotify · Netflix · Pinterest · Discord — butun dunyo mushuk sevuvchilari uchun.', hero_explore: 'Hozir Ko\'rish', hero_radio: '▶ Radio Tinglash', hero_members: 'A\'zolar', hero_catvideos: 'Mushuk Videolari', hero_breeds: 'Zotlar', hero_satisfaction: 'Qoniqish',
    videos_badge: 'Hozir Trendda', videos_title1: 'Virusli', videos_title2: 'Kontent',
    gallery_badge: 'Pinterest Uslubi', gallery_title1: 'Vizual', gallery_title2: 'Galereya', gallery_sub: 'Kattalashtirish uchun rasmga bosing · Saqlash uchun tizimga kiring.',
    enc_badge: 'Felinex Bilimlar Bazasi', enc_title1: 'Mushuklar', enc_title2: 'Ensiklopediyasi', enc_breeds: 'Top Zotlar', enc_facts: 'Bilasizmi?',
    shop_badge: 'Felinex Do\'koni', shop_title1: 'Premium', shop_title2: 'Mushuklar Do\'koni', shop_sub: 'Sizning qirolingiz uchun maxsus mahsulotlar. Savatchani saqlash uchun kiring.',
    cat_all: 'Barchasi', cat_food: 'Ovqat', cat_toys: 'O\'yinchoqlar', cat_beds: 'Uyalar', cat_tech: 'Texnika', shop_price: 'Narxi',
    quiz_badge: 'Interaktiv', quiz_title1: 'Mushuk IQ', quiz_title2: 'Viktorinasi', quiz_sub: '8 ta savol. Mushuklar haqidagi bilimingizni isbotlang.', quiz_start: '🧠 Boshlash',
    arc_badge: 'O\'yna va Yut', arc_title1: 'O\'yinlar', arc_title2: 'Zonasi', arc_start: '▶ Boshlash', arc_stop: '⏹ To\'xtatish', arc_restart: '↺ Qayta Boshlash', arc_press: 'O\'ynash uchun Boshlashni Bosing', arc_score: 'Hisob',
    cloud_not_connected: 'Ulanmagan', cloud_guest: 'Mehmon Foydalanuvchi', cloud_signin_sub: 'Ma\'lumotlarni sinxronlash uchun kiring.', cloud_favs: '☁️ Saqlanganlar', cloud_sync: 'Mahalliy Sinxronizatsiya', cloud_pro: 'Felinex Pro', cloud_pro_sub: 'Cheksiz saqlash · 8K strim · Eksklyuziv', cloud_upgrade: 'Yangilash',
    contact_badge: 'Biz Bilan Bog\'laning', contact_title1: 'Hamjamiyat', contact_title2: 'Markazi', contact_sub: 'Barcha platformalardagi 2.4M mushuk sevuvchilarga qo\'shiling.', contact_discord: 'Discord serverimizga qo\'shiling', contact_telegram: 'Kundalik kontent oling', contact_instagram: 'Har kuni premium rasmlar', contact_youtube: 'Eng so\'nggi videolarimizni ko\'ring', contact_msg: 'Bizga Xabar Yuboring 📧', contact_send: 'Xabar Yuborish 🐾', contact_email: 'Email Qo\'llab-quvvatlash', contact_email_sub: '24 soat ichida javob beramiz', contact_global: 'Global Hamjamiyat', contact_global_sub: '120 dan ortiq mamlakatlardagi mushuk sevuvchilar bitta platformada birlashgan.', contact_creators: 'Kontent Yaratuvchilar', contact_creators_sub: 'Kanaligizni millionlarga o\'stirish uchun Felinex bilan hamkorlik qiling.', contact_form_name: 'Ismingiz', contact_form_msg: 'Xabaringiz...',
    cart_title: '🛒 Savatchangiz', cart_total: 'Jami:', cart_checkout: 'Rasmiylashtirish', cart_continue: 'Xaridni Davom Ettirish', cart_empty: 'Savatchangiz bo\'sh', cart_empty_sub: 'Yuqoridagi do\'kondan mahsulot qo\'shing!',
    login_title: 'Felinexga Qo\'shiling', login_sub: 'Asboblar paneliga kirish, saqlash va xarid qilish uchun emailingizni kiriting.', login_btn: 'Kirish 🐾', login_pass: 'Parol',
    chat_hi: 'Salom! 🐾 Mendan so\'rang: <strong>faktlar</strong>, <strong>ovqat</strong>, <strong>zotlar</strong>, <strong>salomatlik</strong>, <strong>uyqu</strong>, <strong>viktorina</strong>, yoki <strong>o\'yin</strong>!', chat_placeholder: 'FeliBotdan so\'rang...',
    footer_desc: 'Butun dunyo mushuk sevuvchilari uchun eng zo\'r futuristik ko\'ngilochar ekotizim. V4.0', footer_platform: 'Platforma', footer_learn: 'O\'rganish', footer_rights: '© 2026 Felinex V4. Barcha huquqlar himoyalangan. 🐾', footer_made: 'Butun dunyo mushuklari uchun ❤️ bilan yaratilgan',
    video_comment: '💬 Fikrlar', buy_btn: 'Savatga Qo\'shish', cart_empty_text: 'Savatchangiz bo\'sh', cart_empty_subtext: 'Do\'kondan mahsulot qo\'shing!', comment_placeholder: 'Fikr yozing...', comment_post: 'Yuborish', comment_posted: 'Fikr yuborildi! 💬', login_req_like: '🔐 Videoga layk bosish uchun kiring', login_req_cart: '🔐 Savatchaga qo\'shish uchun kiring', added_to_cart: '🛒 Savatga qo\'shildi!', order_placed: '🎉 Buyurtma berildi! (Demo rejim)', fill_fields: '⚠️ Barcha maydonlarni to\'ldiring', msg_sent: '✅ Xabar yuborildi! Tez orada javob beramiz 🐾', invalid_email: '⚠️ Noto\'g\'ri email kiritildi', logout_msg: '👋 Chiqildi. Ko\'rishguncha!',
    auth_signin: 'Kirish', auth_register: 'Ro\'yxatdan o\'tish', auth_create: 'Hisob yaratish', auth_user: 'Foydalanuvchi nomi', auth_email: 'Email', auth_pass: 'Parol', auth_show_pass: 'Parolni ko\'rsatish', auth_google: 'Google bilan davom etish', auth_facebook: 'Facebook bilan davom etish', auth_pic: 'Profil rasmi', auth_upload: 'Yuklash uchun bosing', auth_logout: 'Chiqish', auth_edit: 'Profilni tahrirlash', auth_save: 'O\'zgarishlarni saqlash', auth_not_found: 'Hisob topilmadi', auth_incorrect: 'Noto\'g\'ri email yoki parol', auth_reg_success: 'Ro\'yxatdan o\'tish muvaffaqiyatli', auth_login_success: 'Tizimga kirish muvaffaqiyatli', code: 'UZ', flag: '🇺🇿'
  },
  ru: {
    nav_videos: 'Видео', nav_gallery: 'Галерея', nav_encyclopedia: 'Энциклопедия', nav_shop: 'Магазин', nav_quiz: 'Квиз', nav_arcade: 'Игры', nav_community: 'Сообщество', nav_signin: 'Войти', nav_logout: 'Выйти',
    hero_badge: 'V4.0 — Все системы работают', hero_sub: 'YouTube · Spotify · Netflix · Pinterest · Discord — для любителей кошек по всему миру.', hero_explore: 'Смотреть', hero_radio: '▶ Радио', hero_members: 'Участников', hero_catvideos: 'Видео', hero_breeds: 'Пород', hero_satisfaction: 'Мур-рейтинг',
    videos_badge: 'В Трендах', videos_title1: 'Вирусный', videos_title2: 'Контент',
    gallery_badge: 'В стиле Pinterest', gallery_title1: 'Визуальная', gallery_title2: 'Галерея', gallery_sub: 'Нажмите на фото для увеличения · Войдите, чтобы сохранить.',
    enc_badge: 'База Знаний Felinex', enc_title1: 'Кошачья', enc_title2: 'Энциклопедия', enc_breeds: 'Топ Пород', enc_facts: 'А вы знали?',
    shop_badge: 'Магазин Felinex', shop_title1: 'Премиум', shop_title2: 'Магазин', shop_sub: 'Лучшие товары для вашей кошки. Войдите, чтобы сохранить корзину.',
    cat_all: 'Все', cat_food: 'Корм', cat_toys: 'Игрушки', cat_beds: 'Лежанки', cat_tech: 'Техно', shop_price: 'Цена',
    quiz_badge: 'Интерактив', quiz_title1: 'Cat IQ', quiz_title2: 'Квиз', quiz_sub: '8 вопросов. Проверьте свои знания о кошках.', quiz_start: '🧠 Начать',
    arc_badge: 'Играй и Выигрывай', arc_title1: 'Аркадная', arc_title2: 'Зона', arc_start: '▶ Старт', arc_stop: '⏹ Стоп', arc_restart: '↺ Рестарт', arc_press: 'Нажмите Старт для игры', arc_score: 'Счет',
    cloud_not_connected: 'Нет подключения', cloud_guest: 'Гость', cloud_signin_sub: 'Войдите для синхронизации данных.', cloud_favs: '☁️ Сохраненное', cloud_sync: 'Локальная Синхронизация', cloud_pro: 'Felinex Pro', cloud_pro_sub: 'Безлимит · 8K стримы · Эксклюзивы', cloud_upgrade: 'Улучшить',
    contact_badge: 'Свяжитесь с нами', contact_title1: 'Центр', contact_title2: 'Сообщества', contact_sub: 'Присоединяйтесь к 2.4M любителей кошек.', contact_discord: 'Наш Discord сервер', contact_telegram: 'Ежедневный контент', contact_instagram: 'Премиум фото каждый день', contact_youtube: 'Смотрите новые видео', contact_msg: 'Напишите нам 📧', contact_send: 'Отправить 🐾', contact_email: 'Поддержка Email', contact_email_sub: 'Ответим в течение 24 часов', contact_global: 'Глобальное сообщество', contact_global_sub: 'Любители кошек из более чем 120 стран на одной платформе.', contact_creators: 'Авторам контента', contact_creators_sub: 'Сотрудничайте с Felinex и развивайте свой канал.', contact_form_name: 'Ваше имя', contact_form_msg: 'Ваше сообщение...',
    cart_title: '🛒 Ваша Корзина', cart_total: 'Итого:', cart_checkout: 'Оформить', cart_continue: 'Продолжить покупки', cart_empty: 'Ваша корзина пуста', cart_empty_sub: 'Добавьте товары из магазина!',
    login_title: 'Войти в Felinex', login_sub: 'Введите email для доступа к панели, сохранениям и магазину.', login_btn: 'Войти 🐾', login_pass: 'Пароль',
    chat_hi: 'Привет! 🐾 Спроси меня: <strong>факты</strong>, <strong>еда</strong>, <strong>породы</strong>, <strong>здоровье</strong>, <strong>сон</strong>, <strong>квиз</strong>, или <strong>игра</strong>!', chat_placeholder: 'Спросите FeliBot...',
    footer_desc: 'Лучшая футуристическая развлекательная экосистема для любителей кошек по всему миру. V4.0', footer_platform: 'Платформа', footer_learn: 'Обучение', footer_rights: '© 2026 Felinex V4. Все права защищены. 🐾', footer_made: 'Сделано с ❤️ для кошек всего мира',
    video_comment: '💬 Комментарии', buy_btn: 'В корзину', cart_empty_text: 'Ваша корзина пуста', cart_empty_subtext: 'Добавьте товары из магазина!', comment_placeholder: 'Напишите комментарий...', comment_post: 'Отправить', comment_posted: 'Комментарий опубликован! 💬', login_req_like: '🔐 Войдите, чтобы ставить лайки', login_req_cart: '🔐 Войдите, чтобы добавить в корзину', added_to_cart: '🛒 Добавлено в корзину!', order_placed: '🎉 Заказ оформлен! (Демо режим)', fill_fields: '⚠️ Пожалуйста, заполните все поля', msg_sent: '✅ Сообщение отправлено! Мы ответим 🐾', invalid_email: '⚠️ Введите корректный email', logout_msg: '👋 Вы вышли. До скорой встречи!',
    auth_signin: 'Войти', auth_register: 'Регистрация', auth_create: 'Создать аккаунт', auth_user: 'Имя пользователя', auth_email: 'Email', auth_pass: 'Пароль', auth_show_pass: 'Показать пароль', auth_google: 'Продолжить с Google', auth_facebook: 'Продолжить с Facebook', auth_pic: 'Фото профиля', auth_upload: 'Нажмите для загрузки', auth_logout: 'Выйти', auth_edit: 'Редактировать профиль', auth_save: 'Сохранить изменения', auth_not_found: 'Аккаунт не найден', auth_incorrect: 'Неверный email или пароль', auth_reg_success: 'Регистрация успешна', auth_login_success: 'Вход успешен', code: 'RU', flag: '🇷🇺'
  },
  de: {
    nav_videos: 'Videos', nav_gallery: 'Galerie', nav_encyclopedia: 'Enzyklopädie', nav_shop: 'Shop', nav_quiz: 'Quiz', nav_arcade: 'Spielhalle', nav_community: 'Community', nav_signin: 'Anmelden', nav_logout: 'Abmelden',
    hero_badge: 'V4.0 — Alle Systeme Online', hero_sub: 'YouTube · Spotify · Netflix · Pinterest · Discord — für Katzenliebhaber weltweit.', hero_explore: 'Jetzt entdecken', hero_radio: '▶ Radio', hero_members: 'Mitglieder', hero_catvideos: 'Katzenvideos', hero_breeds: 'Rassen', hero_satisfaction: 'Zufriedenheit',
    videos_badge: 'Im Trend', videos_title1: 'Virale', videos_title2: 'Inhalte',
    gallery_badge: 'Pinterest-Stil', gallery_title1: 'Visuelle', gallery_title2: 'Galerie', gallery_sub: 'Zum Vergrößern klicken · Zum Speichern anmelden.',
    enc_badge: 'Felinex Wissensdatenbank', enc_title1: 'Katzen-', enc_title2: 'Enzyklopädie', enc_breeds: 'Top-Rassen', enc_facts: 'Wussten Sie schon?',
    shop_badge: 'Felinex Store', shop_title1: 'Premium', shop_title2: 'Shop', shop_sub: 'Die besten Produkte für Ihre Katze. Anmelden, um den Warenkorb zu speichern.',
    cat_all: 'Alle', cat_food: 'Futter', cat_toys: 'Spielzeug', cat_beds: 'Betten', cat_tech: 'Technik', shop_price: 'Preis',
    quiz_badge: 'Interaktiv', quiz_title1: 'Katzen IQ', quiz_title2: 'Quiz', quiz_sub: '8 Fragen. Beweisen Sie Ihr Wissen.', quiz_start: '🧠 Quiz starten',
    arc_badge: 'Spielen & Gewinnen', arc_title1: 'Arcade', arc_title2: 'Zone', arc_start: '▶ Start', arc_stop: '⏹ Stopp', arc_restart: '↺ Neustart', arc_press: 'Start drücken zum Spielen', arc_score: 'Punktzahl',
    cloud_not_connected: 'Nicht verbunden', cloud_guest: 'Gast', cloud_signin_sub: 'Anmelden, um Daten zu synchronisieren.', cloud_favs: '☁️ Gespeichert', cloud_sync: 'Lokale Synchronisation', cloud_pro: 'Felinex Pro', cloud_pro_sub: 'Unbegrenztes Speichern · 8K Streams', cloud_upgrade: 'Upgrade',
    contact_badge: 'Kontakt', contact_title1: 'Community', contact_title2: 'Zentrum', contact_sub: 'Treten Sie 2,4 Mio. Katzenliebhabern bei.', contact_discord: 'Unser Discord-Server', contact_telegram: 'Tägliche Inhalte', contact_instagram: 'Täglich Premium-Fotos', contact_youtube: 'Neueste Videos ansehen', contact_msg: 'Nachricht senden 📧', contact_send: 'Senden 🐾', contact_email: 'E-Mail-Support', contact_email_sub: 'Antwort in 24 Stunden', contact_global: 'Globale Community', contact_global_sub: 'Mehr als 120 Länder.', contact_creators: 'Content Creator', contact_creators_sub: 'Arbeiten Sie mit uns zusammen.', contact_form_name: 'Ihr Name', contact_form_msg: 'Ihre Nachricht...',
    cart_title: '🛒 Ihr Warenkorb', cart_total: 'Gesamt:', cart_checkout: 'Zur Kasse', cart_continue: 'Weiter einkaufen', cart_empty: 'Ihr Warenkorb ist leer', cart_empty_sub: 'Fügen Sie Artikel hinzu!',
    login_title: 'Felinex beitreten', login_sub: 'Geben Sie Ihre E-Mail ein, um sich anzumelden.', login_btn: 'Zugang 🐾', login_pass: 'Passwort',
    chat_hi: 'Hallo! 🐾 Frag mich nach: <strong>Fakten</strong>, <strong>Futter</strong>, <strong>Rassen</strong>, <strong>Gesundheit</strong>, <strong>Schlaf</strong>, <strong>Quiz</strong> oder <strong>Spiel</strong>!', chat_placeholder: 'FeliBot fragen...',
    footer_desc: 'Das ultimative Ökosystem für Katzenliebhaber. V4.0', footer_platform: 'Plattform', footer_learn: 'Lernen', footer_rights: '© 2026 Felinex V4. Alle Rechte vorbehalten. 🐾', footer_made: 'Mit ❤️ für Katzen gemacht',
    video_comment: '💬 Kommentare', buy_btn: 'In den Warenkorb', cart_empty_text: 'Warenkorb ist leer', cart_empty_subtext: 'Artikel hinzufügen!', comment_placeholder: 'Kommentar schreiben...', comment_post: 'Posten', comment_posted: 'Kommentar gepostet! 💬', login_req_like: '🔐 Zum Liken anmelden', login_req_cart: '🔐 Zum Hinzufügen anmelden', added_to_cart: '🛒 Hinzugefügt!', order_placed: '🎉 Bestellung aufgegeben! (Demo)', fill_fields: '⚠️ Bitte alle Felder ausfüllen', msg_sent: '✅ Nachricht gesendet! 🐾', invalid_email: '⚠️ Gültige E-Mail eingeben', logout_msg: '👋 Abgemeldet. Bis bald!',
    auth_signin: 'Anmelden', auth_register: 'Registrieren', auth_create: 'Konto erstellen', auth_user: 'Benutzername', auth_email: 'E-Mail', auth_pass: 'Passwort', auth_show_pass: 'Passwort anzeigen', auth_google: 'Weiter mit Google', auth_facebook: 'Weiter mit Facebook', auth_pic: 'Profilbild', auth_upload: 'Zum Hochladen klicken', auth_logout: 'Abmelden', auth_edit: 'Profil bearbeiten', auth_save: 'Änderungen speichern', auth_not_found: 'Konto nicht gefunden', auth_incorrect: 'Falsche E-Mail oder Passwort', auth_reg_success: 'Registrierung erfolgreich', auth_login_success: 'Anmeldung erfolgreich', code: 'DE', flag: '🇩🇪'
  },
  ko: {
    nav_videos: '비디오', nav_gallery: '갤러리', nav_encyclopedia: '백과사전', nav_shop: '상점', nav_quiz: '퀴즈', nav_arcade: '아케이드', nav_community: '커뮤니티', nav_signin: '로그인', nav_logout: '로그아웃',
    hero_badge: 'V4.0 — 모든 시스템 정상 작동', hero_sub: '전 세계 고양이 애호가를 위한 YouTube · Spotify · Netflix · Pinterest · Discord.', hero_explore: '지금 탐색하기', hero_radio: '▶ 라디오 재생', hero_members: '회원', hero_catvideos: '고양이 비디오', hero_breeds: '품종', hero_satisfaction: '만족도',
    videos_badge: '현재 트렌드', videos_title1: '바이럴', videos_title2: '콘텐츠',
    gallery_badge: '핀터레스트 스타일', gallery_title1: '비주얼', gallery_title2: '갤러리', gallery_sub: '사진을 클릭하여 확대 · 즐겨찾기를 저장하려면 로그인하세요.',
    enc_badge: 'Felinex 지식 기반', enc_title1: '고양이', enc_title2: '백과사전', enc_breeds: '인기 품종', enc_facts: '알고 계셨나요?',
    shop_badge: 'Felinex 스토어', shop_title1: '프리미엄', shop_title2: '상점', shop_sub: '당신의 반려묘를 위한 최고의 제품. 카트를 저장하려면 로그인하세요.',
    cat_all: '전체', cat_food: '사료', cat_toys: '장난감', cat_beds: '침대 & 집', cat_tech: '테크', shop_price: '가격',
    quiz_badge: '인터랙티브', quiz_title1: 'Cat IQ', quiz_title2: '퀴즈', quiz_sub: '8개의 질문. 고양이 지식을 증명하세요.', quiz_start: '🧠 퀴즈 시작',
    arc_badge: '플레이 & 우승', arc_title1: '아케이드', arc_title2: '존', arc_start: '▶ 시작', arc_stop: '⏹ 정지', arc_restart: '↺ 재시작', arc_press: '시작을 누르세요', arc_score: '점수',
    cloud_not_connected: '연결 안됨', cloud_guest: '게스트 사용자', cloud_signin_sub: '데이터를 동기화하려면 로그인하세요.', cloud_favs: '☁️ 저장된 즐겨찾기', cloud_sync: '로컬 클라우드 동기화', cloud_pro: 'Felinex Pro', cloud_pro_sub: '무제한 저장 · 8K 스트리밍 · 독점 제공', cloud_upgrade: '업그레이드',
    contact_badge: '우리와 연결하기', contact_title1: '커뮤니티', contact_title2: '허브', contact_sub: '240만 고양이 애호가와 함께하세요.', contact_discord: 'Discord 서버 참여', contact_telegram: '매일 콘텐츠 받기', contact_instagram: '매일 프리미엄 사진', contact_youtube: '최신 비디오 보기', contact_msg: '메시지 보내기 📧', contact_send: '메시지 전송 🐾', contact_email: '이메일 지원', contact_email_sub: '24시간 이내 응답', contact_global: '글로벌 커뮤니티', contact_global_sub: '120개국 이상의 고양이 애호가들이 모인 플랫폼.', contact_creators: '콘텐츠 크리에이터', contact_creators_sub: 'Felinex와 파트너가 되어 채널을 성장시키세요.', contact_form_name: '이름', contact_form_msg: '메시지...',
    cart_title: '🛒 장바구니', cart_total: '총액:', cart_checkout: '결제하기', cart_continue: '쇼핑 계속하기', cart_empty: '장바구니가 비어 있습니다', cart_empty_sub: '상점에서 아이템을 추가하세요!',
    login_title: 'Felinex 가입', login_sub: '이메일을 입력하여 대시보드에 접근하세요.', login_btn: 'Felinex 접근 🐾', login_pass: '비밀번호',
    chat_hi: '안녕하세요! 🐾 물어보세요: <strong>사실</strong>, <strong>음식</strong>, <strong>품종</strong>, <strong>건강</strong>, <strong>수면</strong>, <strong>퀴즈</strong>, 또는 <strong>게임</strong>!', chat_placeholder: 'FeliBot에게 질문...',
    footer_desc: '전 세계 고양이 애호가를 위한 최고의 미래형 엔터테인먼트 생태계. V4.0', footer_platform: '플랫폼', footer_learn: '학습', footer_rights: '© 2026 Felinex V4. 모든 권리 보유. 🐾', footer_made: '고양이를 위해 ❤️로 만듦',
    video_comment: '💬 댓글', buy_btn: '장바구니 담기', cart_empty_text: '장바구니가 비어 있습니다', cart_empty_subtext: '상점에서 아이템을 추가하세요!', comment_placeholder: '댓글 작성...', comment_post: '게시', comment_posted: '댓글이 게시되었습니다! 💬', login_req_like: '🔐 동영상에 좋아요를 누르려면 로그인하세요', login_req_cart: '🔐 장바구니에 아이템을 추가하려면 로그인하세요', added_to_cart: '🛒 장바구니에 담겼습니다!', order_placed: '🎉 주문이 완료되었습니다! (데모 모드)', fill_fields: '⚠️ 모든 필드를 입력하세요', msg_sent: '✅ 메시지가 전송되었습니다! 🐾', invalid_email: '⚠️ 유효한 이메일을 입력하세요', logout_msg: '👋 로그아웃 되었습니다. 곧 다시 만나요!',
    auth_signin: '로그인', auth_register: '회원가입', auth_create: '계정 만들기', auth_user: '사용자 이름', auth_email: '이메일', auth_pass: '비밀번호', auth_show_pass: '비밀번호 표시', auth_google: 'Google로 계속', auth_facebook: 'Facebook으로 계속', auth_pic: '프로필 사진', auth_upload: '클릭하여 업로드', auth_logout: '로그아웃', auth_edit: '프로필 편집', auth_save: '변경 사항 저장', auth_not_found: '계정을 찾을 수 없습니다', auth_incorrect: '잘못된 이메일 또는 비밀번호', auth_reg_success: '회원가입 성공', auth_login_success: '로그인 성공', code: 'KO', flag: '🇰🇷'
  },
  hi: {
    nav_videos: 'वीडियो', nav_gallery: 'गैलरी', nav_encyclopedia: 'ज्ञानकोश', nav_shop: 'दुकान', nav_quiz: 'क्विज़', nav_arcade: 'आर्केड', nav_community: 'समुदाय', nav_signin: 'साइन इन', nav_logout: 'लॉग आउट',
    hero_badge: 'V4.0 — सभी सिस्टम चालू हैं', hero_sub: 'YouTube · Spotify · Netflix · Pinterest · Discord — दुनिया भर के बिल्ली प्रेमियों के लिए।', hero_explore: 'अभी देखें', hero_radio: '▶ रेडियो', hero_members: 'सदस्य', hero_catvideos: 'बिल्ली के वीडियो', hero_breeds: 'नस्लें', hero_satisfaction: 'संतुष्टि',
    videos_badge: 'अब ट्रेंडिंग', videos_title1: 'वायरल', videos_title2: 'कंटेंट',
    gallery_badge: 'पिनटेरेस्ट स्टाइल', gallery_title1: 'विजुअल', gallery_title2: 'गैलरी', gallery_sub: 'विस्तार करने के लिए फोटो पर क्लिक करें · सहेजने के लिए साइन इन करें।',
    enc_badge: 'Felinex ज्ञानकोश', enc_title1: 'बिल्ली', enc_title2: 'ज्ञानकोश', enc_breeds: 'शीर्ष नस्लें', enc_facts: 'क्या आप जानते हैं?',
    shop_badge: 'Felinex स्टोर', shop_title1: 'प्रीमियम', shop_title2: 'दुकान', shop_sub: 'आपकी बिल्ली के लिए बेहतरीन उत्पाद। कार्ट सहेजने के लिए साइन इन करें।',
    cat_all: 'सभी', cat_food: 'भोजन', cat_toys: 'खिलौने', cat_beds: 'बिस्तर', cat_tech: 'तकनीक', shop_price: 'कीमत',
    quiz_badge: 'इंटरएक्टिव', quiz_title1: 'Cat IQ', quiz_title2: 'क्विज़', quiz_sub: '8 प्रश्न। अपने ज्ञान को साबित करें।', quiz_start: '🧠 क्विज़ शुरू करें',
    arc_badge: 'खेलें और जीतें', arc_title1: 'आर्केड', arc_title2: 'ज़ोन', arc_start: '▶ शुरू करें', arc_stop: '⏹ रोकें', arc_restart: '↺ फिर से शुरू करें', arc_press: 'खेलने के लिए शुरू दबाएं', arc_score: 'स्कोर',
    cloud_not_connected: 'कनेक्ट नहीं है', cloud_guest: 'अतिथि', cloud_signin_sub: 'डेटा सिंक करने के लिए साइन इन करें।', cloud_favs: '☁️ सहेजे गए', cloud_sync: 'लोकल सिंक', cloud_pro: 'Felinex Pro', cloud_pro_sub: 'असीमित सेव · 8K स्ट्रीम', cloud_upgrade: 'अपग्रेड करें',
    contact_badge: 'हमसे जुड़ें', contact_title1: 'समुदाय', contact_title2: 'हब', contact_sub: '24 लाख बिल्ली प्रेमियों से जुड़ें।', contact_discord: 'हमारा Discord सर्वर', contact_telegram: 'दैनिक कंटेंट', contact_instagram: 'प्रीमियम तस्वीरें', contact_youtube: 'नए वीडियो देखें', contact_msg: 'हमें संदेश भेजें 📧', contact_send: 'संदेश भेजें 🐾', contact_email: 'ईमेल सपोर्ट', contact_email_sub: '24 घंटे में उत्तर', contact_global: 'वैश्विक समुदाय', contact_global_sub: '120+ देशों के बिल्ली प्रेमी।', contact_creators: 'कंटेंट क्रिएटर्स', contact_creators_sub: 'अपना चैनल बढ़ाने के लिए जुड़ें।', contact_form_name: 'आपका नाम', contact_form_msg: 'आपका संदेश...',
    cart_title: '🛒 आपका कार्ट', cart_total: 'कुल:', cart_checkout: 'चेकआउट', cart_continue: 'खरीदारी जारी रखें', cart_empty: 'कार्ट खाली है', cart_empty_sub: 'दुकान से आइटम जोड़ें!',
    login_title: 'Felinex से जुड़ें', login_sub: 'लॉगिन करने के लिए ईमेल दर्ज करें।', login_btn: 'पहुंच 🐾', login_pass: 'पासवर्ड',
    chat_hi: 'नमस्ते! 🐾 मुझसे पूछें: <strong>तथ्य</strong>, <strong>भोजन</strong>, <strong>नस्लें</strong>, <strong>स्वास्थ्य</strong>, <strong>नींद</strong>, <strong>क्विज़</strong>, या <strong>गेम</strong>!', chat_placeholder: 'FeliBot से पूछें...',
    footer_desc: 'बिल्ली प्रेमियों के लिए अंतिम भविष्यवादी पारिस्थितिकी तंत्र। V4.0', footer_platform: 'प्लेटफ़ॉर्म', footer_learn: 'सीखें', footer_rights: '© 2026 Felinex V4. सर्वाधिकार सुरक्षित। 🐾', footer_made: 'बिल्लियों के लिए ❤️ से निर्मित',
    video_comment: '💬 टिप्पणियाँ', buy_btn: 'कार्ट में डालें', cart_empty_text: 'कार्ट खाली है', cart_empty_subtext: 'आइटम जोड़ें!', comment_placeholder: 'टिप्पणी लिखें...', comment_post: 'पोस्ट', comment_posted: 'टिप्पणी पोस्ट की गई! 💬', login_req_like: '🔐 लाइक करने के लिए साइन इन करें', login_req_cart: '🔐 कार्ट में जोड़ने के लिए साइन इन करें', added_to_cart: '🛒 कार्ट में जोड़ा गया!', order_placed: '🎉 आदेश दिया गया! (डेमो मोड)', fill_fields: '⚠️ कृपया सभी फ़ील्ड भरें', msg_sent: '✅ संदेश भेजा गया! 🐾', invalid_email: '⚠️ मान्य ईमेल दर्ज करें', logout_msg: '👋 लॉग आउट हो गए। फिर मिलेंगे!',
    auth_signin: 'साइन इन', auth_register: 'रजिस्टर करें', auth_create: 'खाता बनाएं', auth_user: 'उपयोगकर्ता नाम', auth_email: 'ईमेल', auth_pass: 'पासवर्ड', auth_show_pass: 'पासवर्ड दिखाएं', auth_google: 'Google के साथ जारी रखें', auth_facebook: 'Facebook के साथ जारी रखें', auth_pic: 'प्रोफ़ाइल चित्र', auth_upload: 'अपलोड करने के लिए क्लिक करें', auth_logout: 'लॉग आउट', auth_edit: 'प्रोफ़ाइल संपादित करें', auth_save: 'परिवर्तन सहेजें', auth_not_found: 'खाता नहीं मिला', auth_incorrect: 'गलत ईमेल या पासवर्ड', auth_reg_success: 'पंजीकरण सफल', auth_login_success: 'लॉगिन सफल', code: 'HI', flag: '🇮🇳'
  },
  ja: {
    nav_videos: '動画', nav_gallery: 'ギャラリー', nav_encyclopedia: '百科事典', nav_shop: 'ショップ', nav_quiz: 'クイズ', nav_arcade: 'ゲーム', nav_community: 'コミュニティ', nav_signin: 'ログイン', nav_logout: 'ログアウト',
    hero_badge: 'V4.0 — 全システム稼働中', hero_sub: 'YouTube · Spotify · Netflix · Pinterest · Discord — 世界中の猫好きのために。', hero_explore: '今すぐ見る', hero_radio: '▶ ラジオ', hero_members: 'メンバー', hero_catvideos: '動画', hero_breeds: '品種', hero_satisfaction: '満足度',
    videos_badge: 'トレンド', videos_title1: '話題の', videos_title2: 'コンテンツ',
    gallery_badge: 'ピンタレスト風', gallery_title1: 'ビジュアル', gallery_title2: 'ギャラリー', gallery_sub: '写真をクリックで拡大 · 保存するにはログイン。',
    enc_badge: 'Felinex 知識ベース', enc_title1: '猫', enc_title2: '百科事典', enc_breeds: '人気の品種', enc_facts: '豆知識',
    shop_badge: 'Felinex ストア', shop_title1: 'プレミアム', shop_title2: 'ショップ', shop_sub: 'あなたの猫のための厳選商品。保存するにはログイン。',
    cat_all: 'すべて', cat_food: 'フード', cat_toys: 'おもちゃ', cat_beds: 'ベッド', cat_tech: 'テクノロジー', shop_price: '価格',
    quiz_badge: 'インタラクティブ', quiz_title1: '猫 IQ', quiz_title2: 'クイズ', quiz_sub: '全8問。あなたの知識を試しましょう。', quiz_start: '🧠 スタート',
    arc_badge: '遊んで勝つ', arc_title1: 'アーケード', arc_title2: 'ゾーン', arc_start: '▶ スタート', arc_stop: '⏹ ストップ', arc_restart: '↺ リスタート', arc_press: 'スタートを押してプレイ', arc_score: 'スコア',
    cloud_not_connected: '未接続', cloud_guest: 'ゲスト', cloud_signin_sub: 'データを同期するにはログイン。', cloud_favs: '☁️ お気に入り', cloud_sync: 'ローカル同期', cloud_pro: 'Felinex Pro', cloud_pro_sub: '無制限保存 · 8K ストリーミング', cloud_upgrade: 'アップグレード',
    contact_badge: 'お問い合わせ', contact_title1: 'コミュニティ', contact_title2: 'ハブ', contact_sub: '240万人の猫好きと繋がろう。', contact_discord: 'Discord に参加', contact_telegram: '毎日のコンテンツ', contact_instagram: 'プレミアム写真', contact_youtube: '最新動画を見る', contact_msg: 'メッセージを送信 📧', contact_send: '送信 🐾', contact_email: 'メールサポート', contact_email_sub: '24時間以内に返信', contact_global: 'グローバルコミュニティ', contact_global_sub: '120カ国以上の猫好きが一つに。', contact_creators: 'クリエイター', contact_creators_sub: 'Felinexと提携してチャンネルを成長。', contact_form_name: 'お名前', contact_form_msg: 'メッセージ...',
    cart_title: '🛒 カート', cart_total: '合計:', cart_checkout: 'お会計', cart_continue: 'ショッピングを続ける', cart_empty: 'カートは空です', cart_empty_sub: 'ショップからアイテムを追加！',
    login_title: 'Felinex に参加', login_sub: 'ログインしてダッシュボードにアクセス。', login_btn: 'アクセス 🐾', login_pass: 'パスワード',
    chat_hi: 'こんにちは！ 🐾 質問してください: <strong>豆知識</strong>, <strong>食事</strong>, <strong>品種</strong>, <strong>健康</strong>, <strong>睡眠</strong>, <strong>クイズ</strong>, または <strong>ゲーム</strong>!', chat_placeholder: 'FeliBotに質問...',
    footer_desc: '世界中の猫好きのための未来型エンターテインメントエコシステム。V4.0', footer_platform: 'プラットフォーム', footer_learn: '学ぶ', footer_rights: '© 2026 Felinex V4. All rights reserved. 🐾', footer_made: '猫への愛を込めて作成 ❤️',
    video_comment: '💬 コメント', buy_btn: 'カートに追加', cart_empty_text: 'カートは空です', cart_empty_subtext: 'アイテムを追加してください！', comment_placeholder: 'コメントを書く...', comment_post: '投稿', comment_posted: 'コメントを投稿しました！ 💬', login_req_like: '🔐 いいねするにはログイン', login_req_cart: '🔐 カートに追加するにはログイン', added_to_cart: '🛒 カートに追加しました！', order_placed: '🎉 注文完了！ (デモ)', fill_fields: '⚠️ すべての項目を入力してください', msg_sent: '✅ メッセージを送信しました！🐾', invalid_email: '⚠️ 有効なメールアドレスを入力してください', logout_msg: '👋 ログアウトしました。またね！',
    auth_signin: 'サインイン', auth_register: '登録', auth_create: 'アカウント作成', auth_user: 'ユーザー名', auth_email: 'メールアドレス', auth_pass: 'パスワード', auth_show_pass: 'パスワードを表示', auth_google: 'Googleで続行', auth_facebook: 'Facebookで続行', auth_pic: 'プロフィール画像', auth_upload: 'クリックしてアップロード', auth_logout: 'ログアウト', auth_edit: 'プロフィール編集', auth_save: '変更を保存', auth_not_found: 'アカウントが見つかりません', auth_incorrect: 'メールアドレスまたはパスワードが間違っています', auth_reg_success: '登録成功', auth_login_success: 'ログイン成功', code: 'JA', flag: '🇯🇵'
  },
  tr: {
    nav_videos: 'Videolar', nav_gallery: 'Galeri', nav_encyclopedia: 'Ansiklopedi', nav_shop: 'Mağaza', nav_quiz: 'Test', nav_arcade: 'Oyun', nav_community: 'Topluluk', nav_signin: 'Giriş', nav_logout: 'Çıkış',
    hero_badge: 'V4.0 — Tüm Sistemler Aktif', hero_sub: 'YouTube · Spotify · Netflix · Pinterest · Discord — dünyadaki tüm kedi severler için.', hero_explore: 'Keşfet', hero_radio: '▶ Radyo', hero_members: 'Üyeler', hero_catvideos: 'Videolar', hero_breeds: 'Türler', hero_satisfaction: 'Memnuniyet',
    videos_badge: 'Trend', videos_title1: 'Viral', videos_title2: 'İçerik',
    gallery_badge: 'Pinterest Tarzı', gallery_title1: 'Görsel', gallery_title2: 'Galeri', gallery_sub: 'Büyütmek için tıklayın · Kaydetmek için giriş yapın.',
    enc_badge: 'Felinex Bilgi Bankası', enc_title1: 'Kedi', enc_title2: 'Ansiklopedisi', enc_breeds: 'Popüler Türler', enc_facts: 'Biliyor muydunuz?',
    shop_badge: 'Felinex Mağaza', shop_title1: 'Premium', shop_title2: 'Mağaza', shop_sub: 'Kediniz için en iyi ürünler. Sepeti kaydetmek için giriş yapın.',
    cat_all: 'Hepsi', cat_food: 'Mama', cat_toys: 'Oyuncak', cat_beds: 'Yatak', cat_tech: 'Teknoloji', shop_price: 'Fiyat',
    quiz_badge: 'İnteraktif', quiz_title1: 'Kedi IQ', quiz_title2: 'Testi', quiz_sub: '8 soru. Bilginizi kanıtlayın.', quiz_start: '🧠 Teste Başla',
    arc_badge: 'Oyna ve Kazan', arc_title1: 'Oyun', arc_title2: 'Alanı', arc_start: '▶ Başla', arc_stop: '⏹ Dur', arc_restart: '↺ Yeniden', arc_press: 'Oynamak için Başla\'ya bas', arc_score: 'Puan',
    cloud_not_connected: 'Bağlı Değil', cloud_guest: 'Misafir', cloud_signin_sub: 'Verileri senkronize etmek için giriş yapın.', cloud_favs: '☁️ Kaydedilenler', cloud_sync: 'Yerel Senkron', cloud_pro: 'Felinex Pro', cloud_pro_sub: 'Sınırsız kayıt · 8K yayın', cloud_upgrade: 'Yükselt',
    contact_badge: 'Bize Ulaşın', contact_title1: 'Topluluk', contact_title2: 'Merkezi', contact_sub: '2.4M kedi severe katılın.', contact_discord: 'Discord sunucumuz', contact_telegram: 'Günlük içerikler', contact_instagram: 'Premium fotoğraflar', contact_youtube: 'En yeni videolar', contact_msg: 'Mesaj Gönder 📧', contact_send: 'Gönder 🐾', contact_email: 'E-posta Destek', contact_email_sub: '24 saatte yanıt', contact_global: 'Küresel Topluluk', contact_global_sub: '120+ ülkeden kedi sever.', contact_creators: 'İçerik Üreticileri', contact_creators_sub: 'Kanalınızı büyütmek için katılın.', contact_form_name: 'Adınız', contact_form_msg: 'Mesajınız...',
    cart_title: '🛒 Sepetiniz', cart_total: 'Toplam:', cart_checkout: 'Ödeme', cart_continue: 'Alışverişe Devam', cart_empty: 'Sepetiniz boş', cart_empty_sub: 'Mağazadan ürün ekleyin!',
    login_title: 'Felinex\'e Katıl', login_sub: 'Giriş yapmak için e-postanızı girin.', login_btn: 'Giriş 🐾', login_pass: 'Şifre',
    chat_hi: 'Merhaba! 🐾 Bana sor: <strong>bilgi</strong>, <strong>mama</strong>, <strong>tür</strong>, <strong>sağlık</strong>, <strong>uyku</strong>, <strong>test</strong>, veya <strong>oyun</strong>!', chat_placeholder: 'FeliBot\'a sor...',
    footer_desc: 'Kedi severler için nihai ekosistem. V4.0', footer_platform: 'Platform', footer_learn: 'Öğren', footer_rights: '© 2026 Felinex V4. Tüm hakları saklıdır. 🐾', footer_made: 'Kediler için ❤️ ile yapıldı',
    video_comment: '💬 Yorumlar', buy_btn: 'Sepete Ekle', cart_empty_text: 'Sepetiniz boş', cart_empty_subtext: 'Ürün ekleyin!', comment_placeholder: 'Yorum yaz...', comment_post: 'Gönder', comment_posted: 'Yorum gönderildi! 💬', login_req_like: '🔐 Beğenmek için giriş yapın', login_req_cart: '🔐 Sepete eklemek için giriş yapın', added_to_cart: '🛒 Sepete eklendi!', order_placed: '🎉 Sipariş alındı! (Demo)', fill_fields: '⚠️ Lütfen tüm alanları doldurun', msg_sent: '✅ Mesaj gönderildi! 🐾', invalid_email: '⚠️ Geçerli bir e-posta girin', logout_msg: '👋 Çıkış yapıldı. Görüşürüz!',
    auth_signin: 'Giriş Yap', auth_register: 'Kayıt Ol', auth_create: 'Hesap Oluştur', auth_user: 'Kullanıcı Adı', auth_email: 'E-posta', auth_pass: 'Şifre', auth_show_pass: 'Şifreyi Göster', auth_google: 'Google ile Devam Et', auth_facebook: 'Facebook ile Devam Et', auth_pic: 'Profil Resmi', auth_upload: 'Yüklemek için tıkla', auth_logout: 'Çıkış Yap', auth_edit: 'Profili Düzenle', auth_save: 'Değişiklikleri Kaydet', auth_not_found: 'Hesap bulunamadı', auth_incorrect: 'Hatalı e-posta veya şifre', auth_reg_success: 'Kayıt başarılı', auth_login_success: 'Giriş başarılı', code: 'TR', flag: '🇹🇷'
  },
  tl: {
    nav_videos: 'Videos', nav_gallery: 'Gallery', nav_encyclopedia: 'Ensiklopedya', nav_shop: 'Tindahan', nav_quiz: 'Pagsusulit', nav_arcade: 'Palaruan', nav_community: 'Komunidad', nav_signin: 'Mag-sign In', nav_logout: 'Mag-log Out',
    hero_badge: 'V4.0 — Gumagana ang Lahat', hero_sub: 'YouTube · Spotify · Netflix · Pinterest · Discord — para sa mga cat lovers sa buong mundo.', hero_explore: 'Tingnan Ngayon', hero_radio: '▶ Play Radio', hero_members: 'Miyembro', hero_catvideos: 'Videos ng Pusa', hero_breeds: 'Lahi', hero_satisfaction: 'Kasiyahan',
    videos_badge: 'Sikat Ngayon', videos_title1: 'Viral', videos_title2: 'Nilalaman',
    gallery_badge: 'Estilong Pinterest', gallery_title1: 'Visual', gallery_title2: 'Gallery', gallery_sub: 'I-click ang litrato para palakihin · Mag-sign in para i-save.',
    enc_badge: 'Felinex Kaalaman', enc_title1: 'Ensiklopedya ng', enc_title2: 'Pusa', enc_breeds: 'Sikat na Lahi', enc_facts: 'Alam mo ba?',
    shop_badge: 'Tindahan ng Felinex', shop_title1: 'Premium', shop_title2: 'Tindahan', shop_sub: 'Mga produkto para sa iyong pusa. Mag-sign in para i-save ang cart.',
    cat_all: 'Lahat', cat_food: 'Pagkain', cat_toys: 'Laruan', cat_beds: 'Kama', cat_tech: 'Teknolohiya', shop_price: 'Presyo',
    quiz_badge: 'Interactive', quiz_title1: 'Pusa IQ', quiz_title2: 'Pagsusulit', quiz_sub: '8 tanong. Patunayan ang iyong kaalaman.', quiz_start: '🧠 Simulan ang Pagsusulit',
    arc_badge: 'Maglaro & Manalo', arc_title1: 'Arcade', arc_title2: 'Zone', arc_start: '▶ Simulan', arc_stop: '⏹ Ihinto', arc_restart: '↺ Ulitin', arc_press: 'Pindutin ang Start para maglaro', arc_score: 'Iskor',
    cloud_not_connected: 'Hindi Konektado', cloud_guest: 'Bisita', cloud_signin_sub: 'Mag-sign in para ma-sync ang data.', cloud_favs: '☁️ Mga Na-save', cloud_sync: 'Lokal na Pag-sync', cloud_pro: 'Felinex Pro', cloud_pro_sub: 'Walang limitasyong pag-save · 8K streams', cloud_upgrade: 'I-upgrade',
    contact_badge: 'Makipag-ugnayan', contact_title1: 'Komunidad', contact_title2: 'Hub', contact_sub: 'Sumali sa 2.4M cat lovers.', contact_discord: 'Sumali sa aming Discord', contact_telegram: 'Kumuha ng araw-araw na nilalaman', contact_instagram: 'Premium na litrato araw-araw', contact_youtube: 'Panoorin ang pinakabagong videos', contact_msg: 'Magpadala ng Mensahe 📧', contact_send: 'Ipadala 🐾', contact_email: 'Suporta sa Email', contact_email_sub: 'Sasagot sa loob ng 24 oras', contact_global: 'Pandaigdigang Komunidad', contact_global_sub: '120+ bansa na konektado.', contact_creators: 'Mga Gumagawa ng Nilalaman', contact_creators_sub: 'Makipagtulungan sa amin.', contact_form_name: 'Iyong Pangalan', contact_form_msg: 'Iyong mensahe...',
    cart_title: '🛒 Iyong Cart', cart_total: 'Kabuuan:', cart_checkout: 'Checkout', cart_continue: 'Ituloy ang Pamimili', cart_empty: 'Walang laman ang cart', cart_empty_sub: 'Magdagdag ng items mula sa tindahan!',
    login_title: 'Sumali sa Felinex', login_sub: 'I-enter ang email para makapasok.', login_btn: 'Pumasok 🐾', login_pass: 'Password',
    chat_hi: 'Hi! 🐾 Tanungin mo ako tungkol sa: <strong>facts</strong>, <strong>pagkain</strong>, <strong>lahi</strong>, <strong>kalusugan</strong>, <strong>tulog</strong>, <strong>quiz</strong>, o <strong>laro</strong>!', chat_placeholder: 'Magtanong kay FeliBot...',
    footer_desc: 'Ang pinakamagandang ecosystem para sa cat lovers. V4.0', footer_platform: 'Plataporma', footer_learn: 'Matuto', footer_rights: '© 2026 Felinex V4. All rights reserved. 🐾', footer_made: 'Ginawa ng may ❤️ para sa mga pusa',
    video_comment: '💬 Komento', buy_btn: 'Idagdag sa Cart', cart_empty_text: 'Walang laman', cart_empty_subtext: 'Magdagdag ng produkto!', comment_placeholder: 'Sumulat ng komento...', comment_post: 'I-post', comment_posted: 'Na-post na ang komento! 💬', login_req_like: '🔐 Mag-sign in para mag-like', login_req_cart: '🔐 Mag-sign in para magdagdag sa cart', added_to_cart: '🛒 Naidagdag sa cart!', order_placed: '🎉 Nakumpirma ang order! (Demo)', fill_fields: '⚠️ Punan lahat ng detalye', msg_sent: '✅ Naipadala ang mensahe! 🐾', invalid_email: '⚠️ Maglagay ng tamang email', logout_msg: '👋 Nag-log out na. Hanggang sa muli!',
    auth_signin: 'Mag-sign In', auth_register: 'Magrehistro', auth_create: 'Gumawa ng Account', auth_user: 'Username', auth_email: 'Email', auth_pass: 'Password', auth_show_pass: 'Ipakita ang Password', auth_google: 'Magpatuloy sa Google', auth_facebook: 'Magpatuloy sa Facebook', auth_pic: 'Larawan ng Profile', auth_upload: 'I-click upang i-upload', auth_logout: 'Mag-log Out', auth_edit: 'I-edit ang Profile', auth_save: 'I-save ang mga Pagbabago', auth_not_found: 'Hindi nahanap ang account', auth_incorrect: 'Maling email o password', auth_reg_success: 'Matagumpay ang pagpaparehistro', auth_login_success: 'Matagumpay na pag-log in', code: 'TL', flag: '🇵🇭'
  },
  ar: {
    nav_videos: 'فيديو', nav_gallery: 'معرض', nav_encyclopedia: 'موسوعة', nav_shop: 'متجر', nav_quiz: 'اختبار', nav_arcade: 'ألعاب', nav_community: 'مجتمع', nav_signin: 'دخول', nav_logout: 'خروج',
    hero_badge: 'V4.0 — جميع الأنظمة تعمل', hero_sub: 'YouTube · Spotify · Netflix · Pinterest · Discord — لعشاق القطط حول العالم.', hero_explore: 'استكشف الآن', hero_radio: '▶ تشغيل الراديو', hero_members: 'الأعضاء', hero_catvideos: 'مقاطع القطط', hero_breeds: 'السلالات', hero_satisfaction: 'مستوى الرضا',
    videos_badge: 'الشائع الآن', videos_title1: 'محتوى', videos_title2: 'رائج',
    gallery_badge: 'نمط Pinterest', gallery_title1: 'المعرض', gallery_title2: 'البصري', gallery_sub: 'انقر على الصورة للتكبير · قم بتسجيل الدخول للحفظ.',
    enc_badge: 'قاعدة بيانات Felinex', enc_title1: 'موسوعة', enc_title2: 'القطط', enc_breeds: 'أفضل السلالات', enc_facts: 'هل تعلم؟',
    shop_badge: 'متجر Felinex', shop_title1: 'المتجر', shop_title2: 'المميز', shop_sub: 'أفضل المنتجات لقطتك. قم بتسجيل الدخول لحفظ سلتك.',
    cat_all: 'الكل', cat_food: 'طعام', cat_toys: 'ألعاب', cat_beds: 'أسرة', cat_tech: 'تقنية', shop_price: 'السعر',
    quiz_badge: 'تفاعلي', quiz_title1: 'ذكاء القطط', quiz_title2: 'اختبار', quiz_sub: '8 أسئلة. أثبت معرفتك.', quiz_start: '🧠 ابدأ الاختبار',
    arc_badge: 'العب واربح', arc_title1: 'منطقة', arc_title2: 'الألعاب', arc_start: '▶ ابدأ', arc_stop: '⏹ توقف', arc_restart: '↺ إعادة', arc_press: 'اضغط ابدأ للعب', arc_score: 'النتيجة',
    cloud_not_connected: 'غير متصل', cloud_guest: 'زائر', cloud_signin_sub: 'سجل الدخول لمزامنة بياناتك.', cloud_favs: '☁️ المفضلة', cloud_sync: 'مزامنة سحابية', cloud_pro: 'Felinex Pro', cloud_pro_sub: 'حفظ لا محدود · 8K بث', cloud_upgrade: 'ترقية',
    contact_badge: 'تواصل معنا', contact_title1: 'مركز', contact_title2: 'المجتمع', contact_sub: 'انضم إلى 2.4M محب للقطط.', contact_discord: 'خادم Discord الخاص بنا', contact_telegram: 'احصل على محتوى يومي', contact_instagram: 'صور مميزة يومياً', contact_youtube: 'شاهد أحدث فيديوهاتنا', contact_msg: 'أرسل لنا رسالة 📧', contact_send: 'إرسال 🐾', contact_email: 'دعم البريد الإلكتروني', contact_email_sub: 'الرد خلال 24 ساعة', contact_global: 'مجتمع عالمي', contact_global_sub: 'أكثر من 120 دولة متصلة.', contact_creators: 'صناع المحتوى', contact_creators_sub: 'شاركنا لتطوير قناتك.', contact_form_name: 'اسمك', contact_form_msg: 'رسالتك...',
    cart_title: '🛒 سلتك', cart_total: 'المجموع:', cart_checkout: 'الدفع', cart_continue: 'متابعة التسوق', cart_empty: 'سلتك فارغة', cart_empty_sub: 'أضف منتجات من المتجر!',
    login_title: 'انضم إلى Felinex', login_sub: 'أدخل بريدك الإلكتروني للدخول.', login_btn: 'دخول 🐾', login_pass: 'كلمة المرور',
    chat_hi: 'مرحباً! 🐾 اسألني عن: <strong>حقائق</strong>, <strong>طعام</strong>, <strong>سلالات</strong>, <strong>صحة</strong>, <strong>نوم</strong>, <strong>اختبار</strong>, أو <strong>لعبة</strong>!', chat_placeholder: 'اسأل FeliBot...',
    footer_desc: 'أفضل منصة لعشاق القطط حول العالم. V4.0', footer_platform: 'المنصة', footer_learn: 'تعلم', footer_rights: '© 2026 Felinex V4. جميع الحقوق محفوظة. 🐾', footer_made: 'صنع بـ ❤️ من أجل القطط',
    video_comment: '💬 التعليقات', buy_btn: 'أضف للسلة', cart_empty_text: 'السلة فارغة', cart_empty_subtext: 'أضف منتجات!', comment_placeholder: 'اكتب تعليقاً...', comment_post: 'إرسال', comment_posted: 'تم نشر التعليق! 💬', login_req_like: '🔐 سجل الدخول للإعجاب', login_req_cart: '🔐 سجل الدخول للإضافة', added_to_cart: '🛒 تمت الإضافة للسلة!', order_placed: '🎉 تم الطلب! (وضع تجريبي)', fill_fields: '⚠️ يرجى تعبئة جميع الحقول', msg_sent: '✅ تم إرسال الرسالة! 🐾', invalid_email: '⚠️ بريد غير صالح', logout_msg: '👋 تم تسجيل الخروج!',
    auth_signin: 'تسجيل الدخول', auth_register: 'تسجيل', auth_create: 'إنشاء حساب', auth_user: 'اسم المستخدم', auth_email: 'البريد الإلكتروني', auth_pass: 'كلمة المرور', auth_show_pass: 'إظهار كلمة المرور', auth_google: 'المتابعة باستخدام Google', auth_facebook: 'المتابعة باستخدام Facebook', auth_pic: 'صورة الملف الشخصي', auth_upload: 'انقر للتحميل', auth_logout: 'تسجيل خروج', auth_edit: 'تعديل الملف الشخصي', auth_save: 'حفظ التغييرات', auth_not_found: 'الحساب غير موجود', auth_incorrect: 'البريد الإلكتروني أو كلمة المرور غير صحيحة', auth_reg_success: 'تم التسجيل بنجاح', auth_login_success: 'تم تسجيل الدخول بنجاح', code: 'AR', flag: '🇸🇦'
  }
};

const DB_TRANS = {
  en: {
    videos: ["Simon's Cat — Cat Man Do", "Relaxing Cat ASMR 8hrs", "Bengal Goes Full Chaos", "Hilarious Cat Fails 2024", "Try Not to Laugh — Cats", "Smart Cat Opens Doors", "Viral Cat Shorts Megamix", "Baby Kittens First Day Home", "Simon's Cat — The Box", "Cat vs Cucumber Challenge", "Cutest Kittens Compilation", "Keyboard Cat — The Original"],
    vtags: ["Classic", "Sleep", "Action", "Comedy", "Memes", "Smart", "Shorts", "Kittens", "Animated", "Funny", "Aww", "Legend"],
    gallery: ["Sunset Tabby", "Baby Whiskers", "Sleepy Dreams", "Snow Queen", "Cat Portrait", "Cloud Fluff", "Monochrome", "Morning Yawn", "Persian Royalty", "Galaxy Eyes", "Tiny Paws", "Forest Explorer"],
    b_badges: ["Gentle Giant", "Luxury Class", "Wild Blood", "Super Social", "Iconic Ears", "Hypoallergenic"],
    b_desc: [
      "The world's largest domestic breed. Dog-like loyalty, tufted ears, and a magnificent bushy tail. Loves water and learns tricks easily.",
      "The epitome of feline luxury. Flat-faced aristocrats with floor-length silky coats. Quiet, gentle, and absolutely regal.",
      "Descended from Asian Leopard Cats. Stunning spotted coats, athletic bodies, and wild energy. They love to climb and swim.",
      "The most vocal cat breed. Deeply social and opinionated — they will hold full conversations with you all day long.",
      "Famous for their folded ears giving an owl-like appearance. Calm, adaptable, and addictively charming. Great with children.",
      "Ancient Russian forest cat built for extreme cold. Triple-coat insulation. Surprisingly hypoallergenic and fiercely loyal."
    ],
    b_weight: "Weight", b_life: "Lifespan", b_energy: "Energy",
    b_energy_vals: ["High", "Low", "V.High", "High", "Med", "Med"],
    f_title: ["100 Sounds", "70% Asleep", "Healing Purr", "Night Vision", "90% Similar", "Nose Prints", "48 km/h", "Gravity Falls"],
    f_text: [
      "Cats make over 100 distinct vocalizations, while dogs manage only about 10.",
      "Cats sleep 70% of their lives — up to 16 hours a day — conserving energy for explosive hunts.",
      "Cat purrs vibrate at 25–150 Hz — a frequency scientifically proven to promote bone healing and reduce stress.",
      "Cats see 6× better than humans in low light. Their pupils can expand to fill almost the entire eye.",
      "A cat's brain is 90% biologically similar to a human brain — emotions form in the same regions.",
      "Every cat's nose leather is unique — like a human fingerprint. No two are alike.",
      "Domestic cats can sprint up to 48 km/h in short bursts — faster than Usain Bolt.",
      "Cats always land on their feet thanks to their 'righting reflex' — an innate ability to orient mid-air."
    ],
    s_names: ["Royal Salmon Premium", "Laser Turbo Pro 3000", "Cosmic Plush Cave Bed", "Skyscraper Cat Tower", "SilkPaw Self-Groomer", "AquaPurr Water Fountain", "NeonTag GPS Collar", "Felinex Premium Treats"],
    s_desc: [
      "High-protein grain-free wet food. Vet approved for all breeds.",
      "Automated laser toy with 360° random pattern. USB rechargeable.",
      "Ultra-soft warming cave bed with self-heating memory foam.",
      "185cm sisal tree with 6 levels, hammocks, and built-in dangler.",
      "Corner wall groomer with catnip infused bristles. Self-install.",
      "Whisper-quiet 2.5L stainless steel fountain. Encourages hydration.",
      "Real-time GPS tracking. Waterproof. 7-day battery. App included.",
      "Irresistible freeze-dried chicken bites. Pure protein, no fillers."
    ],
    s_badges: ["Best Seller", "New", "", "-20%", "Hot 🔥", "", "Tech", "Fan Fav"],
    s_cat: ["food", "tech", "beds", "beds", "toys", "tech", "tech", "food"],
    quiz: {
      q: ['How many hours a day does the average cat sleep?', 'What is a group of cats called?', 'Which breed is the largest domestic cat?', 'Cats can make approximately how many different sounds?', 'At what frequency do cats purr (Hz)?', 'Which is NOT a real cat breed?', "A cat's nose print is unique, like a human fingerprint:", 'How many toes do cats have on their front paws (usually)?'],
      o: [['6–8 hours', '10–12 hours', '13–16 hours', '20+ hours'], ['Pack', 'Clowder', 'Herd', 'Flock'], ['Persian', 'Siamese', 'Maine Coon', 'Bengal'], ['10', '30', '70', '100+'], ['5–10', '25–150', '200–300', '500+'], ['Scottish Fold', 'Siberian', 'Arctic Snow', 'Turkish Van'], ['False', 'True', 'Only in some breeds', 'Not proven'], ['4', '5', '6', 'It varies']]
    },
    bot: {
      fact: ['🐾 Cats have 32 muscles in each ear — they can rotate independently up to 180° to pinpoint sounds!', "🧠 A cat's brain is 90% biologically similar to a human brain. They process emotions in the exact same regions we do.", "😺 Cats can't taste sweetness! They lack the sweet taste receptor gene — they're obligate carnivores.", '🌙 Cats can see in near-total darkness — their eyes are 6× more light-sensitive than human eyes.', "🐾 The ridges on a cat's nose are as unique as a human fingerprint. No two are alike!"],
      food: ['🍗 Cats are obligate carnivores — they NEED animal protein to survive. A vegetarian diet can be fatal.', '🐟 Fish can be an occasional treat, but too much tuna can cause mercury poisoning in cats. Moderation is key.', '🚫 NEVER feed cats: onions, garlic, chocolate, grapes, raisins, alcohol, raw dough, or xylitol.', '💧 Cats have a naturally low thirst drive (wild ancestors got water from prey). Wet food keeps them hydrated!', '🥩 Quality cat food should list real meat (chicken, turkey, salmon) as the FIRST ingredient — not corn or wheat fillers.'],
      breed: ['🐱 Maine Coon: Gentle giant, weighs up to 10kg, loves water, famously dog-like. Great with families!', '😻 Persian: Ultimate lap cat. Floor-length silky coat, very quiet, needs daily grooming but worth it.', '⚡ Bengal: Wild leopard-cat ancestry. Spotted coat, incredible athleticism, loves to swim and climb.', '🎵 Siamese: The most vocal breed. Social, opinionated, and will hold full conversations with you.', '🇷🇺 Siberian: Hypoallergenic powerhouse. Ancient Russian forest cat built for extreme cold weather.'],
      health: ['💊 Cats should visit a vet at LEAST once a year. Core vaccines: FVRCP (combo) and Rabies.', '🦷 Dental disease affects 70% of cats over 3 years old. Brush their teeth or use vet-approved dental treats!', '⚖️ Obesity is the #1 health issue in domestic cats. Measure food portions and avoid free-feeding dry kibble.', '🪱 Deworm and deflea regularly — even INDOOR cats can get parasites from shoes, open windows, or insects.', '🩺 Spay/neuter your cat: prevents certain cancers, reduces aggression, and can add years to their life.'],
      sleep: ['💤 Cats sleep 12–16 hours daily. This is evolutionary energy conservation — not laziness!', '🌙 Cats are crepuscular — most active at dawn and dusk. They evolved to hunt in low light conditions.', '🐾 Cats enter REM sleep and actually dream! You may see twitching paws as they chase virtual mice in dreamland.', '🛏️ If your cat sleeps on you, take it as the highest compliment — they choose spots based on warmth, safety, and YOUR scent.'],
      quiz: ['🧠 Scroll to the Quiz section and test your feline knowledge! 8 questions ranging from easy to expert.', "🎯 Tip: The quiz covers sleep habits, breeds, anatomy, and cat behavior. Think you can get 8/8?"],
      game: ['🎮 The Arcade Zone has Mouse Catcher Pro! Scroll down and click ▶ Start to play.', '🐭 Catch mice before they escape! Your score resets on each session. How high can you go?'],
      hello: ['😸 Meow! Welcome to Felinex V4 — the ultimate cat ecosystem. Ask me about facts, breeds, food, or health!', "🐾 Hi there! I'm FeliBot v4 — your AI cat companion. Try: 'food tips', 'breed info', or 'cat fact'."],
      default: ["🤔 I didn't quite catch that. Try: 'fact', 'food', 'breed', 'health', 'sleep', 'quiz', or 'game'!", "🐱 Hmm, not sure about that one. Try asking about cat 'facts', 'food tips', or 'breeds'!"]
    }
  },
  uz: {
    videos: ["Simon'ning Mushugi — Cat Man Do", "Dam Oluvchi ASMR 8 soat", "Bengalning To'liq Xaosi", "Qiziqarli Mushuklar 2024", "Kulmaslikka Harakat Qiling", "Aqlli Mushuk Eshik Ochyapti", "Virusli Qisqa Videolar", "Kichik Mushukchalar Birinchi Kuni", "Simon'ning Mushugi — Quti", "Mushuk vs Bodring", "Eng Shirin Mushukchalar", "Klaviatura Mushugi — Original"],
    vtags: ["Klassik", "Uyqu", "Harakat", "Komediya", "Memlar", "Aqlli", "Qisqacha", "Bolalar", "Animatsiya", "Qiziqarli", "Shirin", "Afsona"],
    gallery: ["Quyoshli", "Mo'ylovcha", "Uyquchi", "Qor Malikasi", "Portret", "Yumshoq Bulut", "Oq-Qora", "Ertalabki Esnash", "Fors Qiroli", "Galaktika Ko'zlar", "Kichik Panjalar", "O'rmon Tadqiqotchisi"],
    b_badges: ["Yumshoq Gigant", "Lyuks Klass", "Yovvoyi Qon", "Super Ijtimoiy", "Mashhur Quloqlar", "Gipoallergen"],
    b_desc: [
      "Dunyodagi eng yirik xonaki zot. Itga o'xshash sadoqat, bahaybat dum. Suvni yaxshi ko'radi va tez o'rganadi.",
      "Mushuklar orasida lyuks timsoli. Yassi yuzli, uzun ipak yungli. Sokin, muloyim va juda shohona.",
      "Osiyo leopard mushuklaridan tarqalgan. Ajoyib dog'li yung, atletik tana va yovvoyi energiya. Tirmashishni va suzishni yoqtiradi.",
      "Eng ko'p ovoz chiqaradigan zot. Ijtimoiy va o'z fikriga ega — siz bilan kun bo'yi gaplashadi.",
      "Boyo'g'liga o'xshash quloqlari bilan mashhur. Xotirjam, moslashuvchan va juda jozibali. Bolalar bilan yaxshi chiqishadi.",
      "Qattiq sovuq uchun yaratilgan qadimgi rus o'rmon mushugi. Uch qavatli yung. Ajablanarli darajada gipoallergen va juda sodiq."
    ],
    b_weight: "Og'irligi", b_life: "Umri", b_energy: "Energiya",
    b_energy_vals: ["Yuqori", "Past", "J.Yuqori", "Yuqori", "O'rtacha", "O'rtacha"],
    f_title: ["100 Xil Ovoz", "70% Uyqu", "Shifobaxsh Xurillash", "Tungi Ko'rish", "90% O'xshashlik", "Burun Izlari", "48 km/soat", "Gravitatsiya"],
    f_text: [
      "Mushuklar 100 dan ortiq xil ovoz chiqarishi mumkin, itlar esa atigi 10 ta.",
      "Mushuklar hayotining 70 foizini uxlab o'tkazadi — kuniga 16 soatgacha.",
      "Mushuk xurillashi 25–150 Gts chastotada tebranadi — suyaklarni davolashi isbotlangan.",
      "Mushuklar qorong'ida odamlarga qaraganda 6 barobar yaxshi ko'radi.",
      "Mushuk miyasi inson miyasiga biologik jihatdan 90% o'xshash.",
      "Har bir mushukning burni odamning barmoq izi kabi takrorlanmasdir.",
      "Xonaki mushuklar qisqa masofaga 48 km/soat tezlikda yugura oladi.",
      "Mushuklar doim oyoqqa tushadi, chunki ularda havoda to'g'rilanish instinkti bor."
    ],
    s_names: ["Premium Qizilbaliq", "Lazer Turbo Pro 3000", "Kosmik Yumshoq Uya", "Osmono'par Minorasi", "SilkPaw O'zi-Tarovchi", "AquaPurr Suv Favvorasi", "NeonTag GPS Bo'yinbog'", "Felinex Premium Shirinligi"],
    s_desc: [
      "Yuqori oqsilli donsiz ho'l ovqat. Barcha zotlar uchun veterinar tomonidan tasdiqlangan.",
      "Avtomatik 360° lazerli o'yinchoq. USB orqali quvvatlanadi.",
      "O'zini isitadigan xotira ko'pikli o'ta yumshoq uya.",
      "6 qavatli, gamakli va o'yinchoqli 185 sm balandlikdagi daraxt.",
      "Burchakka o'rnatiladigan yalpizli tarovchi cho'tka.",
      "Juda sokin 2.5L zanglamas po'latdan suv favvorasi.",
      "Haqiqiy vaqtda GPS kuzatuv. Suv o'tkazmaydi. Ilova mavjud.",
      "Muzlatib quritilgan tovuq bo'laklari. Sof oqsil, qo'shimchalarsiz."
    ],
    s_badges: ["Eng Xaridorgir", "Yangi", "", "-20%", "Issiq 🔥", "", "Texnika", "Sevimli"],
    s_cat: ["food", "tech", "beds", "beds", "toys", "tech", "tech", "food"],
    quiz: {
      q: ['O\'rtacha mushuk kuniga necha soat uxlaydi?', 'Mushuklar guruhi nima deb ataladi?', 'Qaysi zot eng yirik xonaki mushuk hisoblanadi?', 'Mushuklar taxminan nechta turli ovoz chiqara oladi?', 'Mushuklar qanday chastotada (Gts) xurillaydi?', 'Qaysi biri haqiqiy mushuk zoti EMAS?', "Mushukning burun izi odamning barmoq izi kabi takrorlanmas:", 'Odatda mushuklarning old panjalarida nechta barmoq bor?'],
      o: [['6–8 soat', '10–12 soat', '13–16 soat', '20+ soat'], ['To\'da', 'Klouder', 'Poda', 'Gala'], ['Fors', 'Siam', 'Meyn Kun', 'Bengal'], ['10', '30', '70', '100+'], ['5–10', '25–150', '200–300', '500+'], ['Shotland Buriq', 'Sibir', 'Arktik Qor', 'Turk Vani'], ['Yolg\'on', 'Rost', 'Faqat ba\'zi zotlarda', 'Isbotlanmagan'], ['4', '5', '6', 'O\'zgarib turadi']]
    },
    bot: {
      fact: ["🐾 Mushuk qulog'ida 32 ta mushak bor — tovushlarni aniqlash uchun ularni 180° gacha aylantira oladi!", "🧠 Mushuk miyasi inson miyasiga biologik 90% o'xshash.", "😺 Mushuklar shirin ta'mni bilmaydi!", "🌙 Mushuklar odamlardan ko'ra qorong'ida 6 barobar yaxshi ko'radi.", "🐾 Mushukning burun izlari barmoq izi kabi takrorlanmas!"],
      food: ["🍗 Mushuklar yirtqich — yashash uchun go'sht kerak.", "🐟 Baliq yaxshi, lekin juda ko'p tunes baliqlari zararli.", "🚫 Hech qachon bermang: piyoz, sarimsoq, shokolad, uzum.", "💧 Mushuklarda chanqoq hissi past. Nam ovqat muhim!", "🥩 Sifatli ovqatda birinchi o'rinda go'sht bo'lishi kerak."],
      breed: ["🐱 Meyn Kun: Yumshoq gigant, oilaga do'st.", "😻 Fors: Haqiqiy qirol(icha), faqat tinchlik va go'zallik.", "⚡ Bengal: Yovvoyi energiya, suvni sevadi.", "🎵 Siam: Eng sergap mushuk.", "🇷🇺 Sibir: Gipoallergen, qalin yungli."],
      health: ["💊 Yiliga kamida bir marta veterinar ko'rigi zarur.", "🦷 3 yoshdan oshgan mushuklarning 70 foizida tish muammolari bor.", "⚖️ Semizlik eng katta muammo. Miqdoriga e'tibor bering.", "🪱 Parazitlarga qarshi dorilarni vaqtida bering.", "🩺 Mushukingizni kastratsiya qildirish umrini uzaytiradi."],
      sleep: ["💤 Mushuklar kuniga 12–16 soat uxlaydi. Bu energiya tejash!", "🌙 Ular ertalab va kechqurun faolroq bo'lishadi.", "🐾 Ular ham tush ko'radi!", "🛏️ Agar mushuk siz bilan uxlasa, demak u sizga to'liq ishonadi."],
      quiz: ["🧠 Viktorina bo'limiga o'ting va o'z bilimingizni sinab ko'ring!", "🎯 Maslahat: Barcha savollar mushuklar haqida!"],
      game: ["🎮 O'yinlar Zonasida Sichqon Ovlash o'yini bor!", "🐭 Qochib ketishidan oldin barcha sichqonlarni ushlang!"],
      hello: ["😸 Miyov! Felinex V4 ga xush kelibsiz. Faktlar yoki ovqat haqida so'rang!", "🐾 Salom! Men FeliBot — sizning sun'iy intellekt yordamchingizman."],
      default: ["🤔 Tushunmadim. 'fakt', 'ovqat', 'uyqu' yoki 'viktorina' deb so'rab ko'ring!", "🐱 Boshqa narsa haqida so'rab ko'ring!"]
    }
  },
  ru: {
    videos: ["Кот Саймона", "Расслабляющий ASMR", "Бенгал в хаосе", "Смешные фейлы", "Попробуй не засмеяться", "Умный кот", "Вирусные короткометражки", "Котята: первый день", "Кот Саймона: Коробка", "Кот vs Огурец", "Милые котята", "Клавишный кот"],
    vtags: ["Классика", "Сон", "Экшен", "Комедия", "Мемы", "Ум", "Шортс", "Котята", "Анимация", "Забавно", "Милота", "Легенда"],
    gallery: ["Солнечный", "Малыш", "Сладкие сны", "Снежная Королева", "Портрет", "Облачко", "ЧБ", "Утренний зевок", "Персидский Король", "Глаза галактики", "Крошечные лапки", "Исследователь"],
    b_badges: ["Нежный Гигант", "Люкс Класс", "Дикая Кровь", "Супер Общительный", "Культовые Уши", "Гипоаллергенный"],
    b_desc: [
      "Самая крупная домашняя порода. Собачья преданность и огромный пушистый хвост. Любит воду.",
      "Воплощение кошачьей роскоши. Аристократы с плоской мордой. Тихие, нежные и очень царственные.",
      "Потомки азиатских леопардовых кошек. Потрясающая пятнистая шерсть и дикая энергия.",
      "Самая разговорчивая порода. Будет поддерживать полноценные беседы с вами весь день.",
      "Знамениты своими сложенными ушами, придающими им вид совы. Спокойные и очаровательные.",
      "Древняя сибирская порода, созданная для сильных холодов. На удивление гипоаллергенна."
    ],
    b_weight: "Вес", b_life: "Срок жизни", b_energy: "Энергия",
    b_energy_vals: ["Высокая", "Низкая", "Оч.Высок.", "Высокая", "Средняя", "Средняя"],
    f_title: ["100 Звуков", "70% Сна", "Лечебное мурчание", "Ночное зрение", "90% Схожести", "Отпечатки носа", "48 км/ч", "Гравитация"],
    f_text: [
      "Кошки издают более 100 различных звуков, тогда как собаки — всего около 10.",
      "Кошки спят 70% своей жизни — до 16 часов в день, экономя энергию.",
      "Мурчание кошки (25–150 Гц) способствует заживлению костей и снижает стресс.",
      "Кошки видят в 6 раз лучше людей в темноте.",
      "Мозг кошки на 90% биологически схож с человеческим.",
      "Отпечаток носа каждой кошки уникален, как отпечаток пальца человека.",
      "Домашние кошки могут разгоняться до 48 км/ч на короткие дистанции.",
      "Кошки всегда приземляются на лапы благодаря рефлексу выпрямления."
    ],
    s_names: ["Премиум Лосось", "Лазер Турбо Про 3000", "Космическая Лежанка", "Небоскреб Когтеточка", "SilkPaw Щетка", "AquaPurr Фонтанчик", "NeonTag GPS Ошейник", "Премиум Лакомства"],
    s_desc: [
      "Беззерновой влажный корм с высоким содержанием белка. Одобрен ветеринарами.",
      "Автоматическая лазерная игрушка (360°). Зарядка от USB.",
      "Ультрамягкая согревающая лежанка с эффектом памяти.",
      "Когтеточка 185 см с 6 уровнями и гамаками.",
      "Настенная щетка для расчесывания с кошачьей мятой.",
      "Бесшумный фонтанчик 2.5л из нержавеющей стали.",
      "GPS отслеживание в реальном времени. Водонепроницаемый.",
      "Сублимированные кусочки курицы. Чистый белок."
    ],
    s_badges: ["Бестселлер", "Новинка", "", "-20%", "Горячо 🔥", "", "Техно", "Выбор фанатов"],
    s_cat: ["food", "tech", "beds", "beds", "toys", "tech", "tech", "food"],
    quiz: {
      q: ['Сколько часов в день спит кошка?', 'Как называется группа кошек?', 'Какая порода самая крупная?', 'Сколько разных звуков может издавать кошка?', 'На какой частоте (Гц) мурчат кошки?', 'Какой породы кошек не существует?', 'Отпечаток носа кошки уникален:', 'Сколько пальцев обычно на передних лапах?'],
      o: [['6–8 часов', '10–12 часов', '13–16 часов', '20+ часов'], ['Стая', 'Клаудер', 'Прайд', 'Стадо'], ['Персидская', 'Сиамская', 'Мейн-кун', 'Бенгальская'], ['10', '30', '70', '100+'], ['5–10', '25–150', '200–300', '500+'], ['Шотландская вислоухая', 'Сибирская', 'Арктическая снежная', 'Турецкий ван'], ['Ложь', 'Правда', 'Только у некоторых пород', 'Не доказано'], ['4', '5', '6', 'По-разному']]
    },
    bot: {
      fact: ["🐾 У кошки 32 мышцы в каждом ухе!", "🧠 Мозг кошки на 90% схож с человеческим.", "😺 Кошки не чувствуют сладкий вкус!", "🌙 Кошки видят в 6 раз лучше в темноте.", "🐾 Отпечатки носа кошки уникальны!"],
      food: ["🍗 Кошки - хищники, им нужно мясо.", "🐟 Слишком много тунца вредно.", "🚫 Не давайте кошкам шоколад, лук, чеснок.", "💧 У кошек низкая жажда. Влажный корм важен!", "🥩 В хорошем корме на первом месте мясо."],
      breed: ["🐱 Мейн-кун: Нежный гигант.", "😻 Персидская: Королевская особа.", "⚡ Бенгальская: Дикая энергия.", "🎵 Сиамская: Очень общительная.", "🇷🇺 Сибирская: Пушистая и гипоаллергенная."],
      health: ["💊 Посещайте ветеринара раз в год.", "🦷 Ухаживайте за зубами питомца.", "⚖️ Ожирение — главная проблема.", "🪱 Регулярно давайте средства от паразитов.", "🩺 Стерилизация продлевает жизнь."],
      sleep: ["💤 Кошки спят 12–16 часов.", "🌙 Они наиболее активны на рассвете и закате.", "🐾 Кошки видят сны!", "🛏️ Если кошка спит на вас, она вам доверяет."],
      quiz: ["🧠 Пройдите квиз и проверьте свои знания!", "🎯 Подсказка: квиз про поведение и биологию кошек."],
      game: ["🎮 В зоне аркад есть игра с мышкой!", "🐭 Поймайте всех мышей!"],
      hello: ["😸 Мяу! Добро пожаловать в Felinex V4.", "🐾 Привет! Я FeliBot — ваш ИИ ассистент."],
      default: ["🤔 Не совсем понял. Спроси про 'факты', 'еду' или 'сон'!", "🐱 Попробуйте спросить о другом."]
    }
  },
  ko: {
    videos: ["Simon's Cat — Cat Man Do", "Relaxing Cat ASMR 8hrs", "Bengal Goes Full Chaos", "Hilarious Cat Fails 2024", "Try Not to Laugh — Cats", "Smart Cat Opens Doors", "Viral Cat Shorts Megamix", "Baby Kittens First Day Home", "Simon's Cat — The Box", "Cat vs Cucumber Challenge", "Cutest Kittens Compilation", "Keyboard Cat — The Original"],
    vtags: ["Classic", "Sleep", "Action", "Comedy", "Memes", "Smart", "Shorts", "Kittens", "Animated", "Funny", "Aww", "Legend"],
    gallery: ["Sunset Tabby", "Baby Whiskers", "Sleepy Dreams", "Snow Queen", "Cat Portrait", "Cloud Fluff", "Monochrome", "Morning Yawn", "Persian Royalty", "Galaxy Eyes", "Tiny Paws", "Forest Explorer"],
    b_badges: ["Gentle Giant", "Luxury Class", "Wild Blood", "Super Social", "Iconic Ears", "Hypoallergenic"],
    b_desc: [
      "세계에서 가장 큰 국내 품종. 개와 같은 충성심. 물을 좋아합니다.",
      "고양이 럭셔리의 전형. 납작한 얼굴과 긴 실크 털. 조용하고 온화합니다.",
      "아시아 표범 고양이의 후손. 멋진 반점 코트, 운동 신경과 야생 에너지.",
      "가장 목소리가 큰 고양이 품종. 매우 사교적이며 하루 종일 대화합니다.",
      "접힌 귀로 유명합니다. 차분하고 적응력이 뛰어나며 매력적입니다.",
      "극한의 추위에 대비해 만들어진 고대 러시아 숲 고양이. 놀라울 정도로 저자극성입니다."
    ],
    b_weight: "체중", b_life: "수명", b_energy: "에너지",
    b_energy_vals: ["높음", "낮음", "매우 높음", "높음", "중간", "중간"],
    f_title: ["100가지 소리", "70% 수면", "치유의 골골송", "야간 시력", "90% 유사성", "코 지문", "48 km/h", "중력"],
    f_text: [
      "고양이는 100가지 이상의 다양한 발성을 만듭니다.",
      "고양이는 인생의 70%를 수면으로 보냅니다.",
      "고양이의 골골송은 뼈 치유를 촉진하는 주파수입니다.",
      "고양이는 어두운 곳에서 사람보다 6배 잘 봅니다.",
      "고양이의 뇌는 인간의 뇌와 생물학적으로 90% 유사합니다.",
      "모든 고양이의 코 지문은 인간의 지문처럼 고유합니다.",
      "집고양이는 단거리에서 최대 48km/h로 달릴 수 있습니다.",
      "고양이는 본능적인 반사 신경 덕분에 항상 발로 착지합니다."
    ],
    s_names: ["로열 연어 프리미엄", "레이저 터보 프로 3000", "코스믹 플러시 동굴 침대", "스카이스크래퍼 캣 타워", "실크포 셀프 그루머", "아쿠아퍼 식수대", "네온태그 GPS 목걸이", "프리미엄 간식"],
    s_desc: [
      "고단백 무곡물 캔 사료. 모든 품종에 대해 수의사 승인.",
      "360° 레이저 장난감. USB 충전식.",
      "매우 부드러운 보온성 메모리 폼 침대.",
      "해먹과 장난감이 내장된 185cm 고양이 나무.",
      "캣닢이 주입된 셀프 벽면 그루머.",
      "조용한 2.5L 스테인리스 스틸 식수대.",
      "실시간 GPS 추적. 방수. 7일 배터리.",
      "동결 건조 닭고기 스낵. 순수 단백질."
    ],
    s_badges: ["베스트셀러", "신제품", "", "-20%", "인기 🔥", "", "테크", "팬 추천"],
    s_cat: ["food", "tech", "beds", "beds", "toys", "tech", "tech", "food"],
    quiz: {
      q: ['평균 고양이는 하루에 몇 시간 자나요?', '고양이 무리를 무엇이라고 부르나요?', '어떤 품종이 가장 큰가요?', '고양이는 약 몇 가지 소리를 낼 수 있나요?', '고양이는 어떤 주파수(Hz)로 골골거리나요?', '실제 고양이 품종이 아닌 것은?', '고양이의 코 지문은 인간의 지문처럼 고유합니다:', '고양이 앞발의 발가락 수는 보통 몇 개인가요?'],
      o: [['6–8 시간', '10–12 시간', '13–16 시간', '20+ 시간'], ['Pack', 'Clowder', 'Herd', 'Flock'], ['페르시안', '샴', '메인쿤', '벵갈'], ['10', '30', '70', '100+'], ['5–10', '25–150', '200–300', '500+'], ['스코티시 폴드', '시베리안', '북극 스노우', '터키시 반'], ['거짓', '참', '일부 품종만', '증명되지 않음'], ['4', '5', '6', '다양함']]
    },
    bot: {
      fact: ["🐾 고양이는 귀마다 32개의 근육이 있습니다!", "🧠 뇌는 인간과 90% 유사합니다.", "😺 단맛을 느끼지 못합니다!", "🌙 야간 시력이 인간의 6배입니다.", "🐾 코 지문은 인간 지문처럼 고유합니다!"],
      food: ["🍗 고양이는 육식동물입니다. 고기가 필요합니다.", "🐟 참치를 너무 많이 주지 마세요.", "🚫 양파, 마늘, 초콜릿은 절대 주지 마세요.", "💧 건식 사료만 주면 수분이 부족할 수 있습니다.", "🥩 고품질 사료의 첫 성분은 고기여야 합니다."],
      breed: ["🐱 메인쿤: 다정한 거인.", "😻 페르시안: 조용하고 우아합니다.", "⚡ 벵갈: 운동신경이 뛰어나고 물을 좋아합니다.", "🎵 샴: 말이 많고 사교적입니다.", "🇷🇺 시베리안: 추위에 강하고 저자극성입니다."],
      health: ["💊 1년에 한 번 수의사 검진을 받으세요.", "🦷 치아 관리가 중요합니다.", "⚖️ 비만은 큰 문제입니다.", "🪱 정기적으로 구충제를 먹이세요.", "🩺 중성화 수술은 수명을 연장합니다."],
      sleep: ["💤 고양이는 하루 12~16시간을 잡니다.", "🌙 주로 새벽과 황혼에 활동합니다.", "🐾 고양이도 꿈을 꿉니다!", "🛏️ 당신 위에서 잔다면 큰 신뢰의 표시입니다."],
      quiz: ["🧠 퀴즈 섹션에서 지식을 테스트하세요!", "🎯 힌트: 고양이의 행동에 관한 질문이 나옵니다."],
      game: ["🎮 아케이드에서 쥐잡기 게임을 하세요!", "🐭 쥐가 도망가기 전에 잡으세요!"],
      hello: ["😸 야옹! Felinex V4에 오신 것을 환영합니다.", "🐾 안녕하세요! 저는 FeliBot입니다."],
      default: ["🤔 잘 모르겠어요. '사실', '음식', '수면'에 대해 물어보세요!", "🐱 다른 것을 질문해주세요!"]
    }
  },
  hi: {
    videos: ["Simon's Cat — Cat Man Do", "Relaxing Cat ASMR 8hrs", "Bengal Goes Full Chaos", "Hilarious Cat Fails 2024", "Try Not to Laugh — Cats", "Smart Cat Opens Doors", "Viral Cat Shorts Megamix", "Baby Kittens First Day Home", "Simon's Cat — The Box", "Cat vs Cucumber Challenge", "Cutest Kittens Compilation", "Keyboard Cat — The Original"],
    vtags: ["Classic", "Sleep", "Action", "Comedy", "Memes", "Smart", "Shorts", "Kittens", "Animated", "Funny", "Aww", "Legend"],
    gallery: ["Sunset Tabby", "Baby Whiskers", "Sleepy Dreams", "Snow Queen", "Cat Portrait", "Cloud Fluff", "Monochrome", "Morning Yawn", "Persian Royalty", "Galaxy Eyes", "Tiny Paws", "Forest Explorer"],
    b_badges: ["Gentle Giant", "Luxury Class", "Wild Blood", "Super Social", "Iconic Ears", "Hypoallergenic"],
    b_desc: [
      "The world's largest domestic breed. Dog-like loyalty.",
      "The epitome of feline luxury. Quiet and gentle.",
      "Descended from Asian Leopard Cats. Wild energy.",
      "The most vocal cat breed. Very social.",
      "Famous for their folded ears. Calm.",
      "Ancient Russian forest cat. Hypoallergenic."
    ],
    b_weight: "Weight", b_life: "Lifespan", b_energy: "Energy",
    b_energy_vals: ["High", "Low", "V.High", "High", "Med", "Med"],
    f_title: ["100 Sounds", "70% Asleep", "Healing Purr", "Night Vision", "90% Similar", "Nose Prints", "48 km/h", "Gravity Falls"],
    f_text: [
      "Cats make over 100 distinct vocalizations.",
      "Cats sleep 70% of their lives.",
      "Cat purrs promote bone healing.",
      "Cats see 6× better than humans in low light.",
      "A cat's brain is 90% biologically similar to a human brain.",
      "Every cat's nose leather is unique.",
      "Domestic cats can sprint up to 48 km/h.",
      "Cats always land on their feet."
    ],
    s_names: ["Royal Salmon Premium", "Laser Turbo Pro 3000", "Cosmic Plush Cave Bed", "Skyscraper Cat Tower", "SilkPaw Self-Groomer", "AquaPurr Water Fountain", "NeonTag GPS Collar", "Felinex Premium Treats"],
    s_desc: [
      "High-protein grain-free wet food.",
      "Automated laser toy with 360° random pattern.",
      "Ultra-soft warming cave bed.",
      "185cm sisal tree with 6 levels.",
      "Corner wall groomer with catnip.",
      "Whisper-quiet 2.5L fountain.",
      "Real-time GPS tracking. Waterproof.",
      "Irresistible freeze-dried chicken bites."
    ],
    s_badges: ["Best Seller", "New", "", "-20%", "Hot 🔥", "", "Tech", "Fan Fav"],
    s_cat: ["food", "tech", "beds", "beds", "toys", "tech", "tech", "food"],
    quiz: {
      q: ['How many hours a day does the average cat sleep?', 'What is a group of cats called?', 'Which breed is the largest domestic cat?', 'Cats can make approximately how many different sounds?', 'At what frequency do cats purr (Hz)?', 'Which is NOT a real cat breed?', "A cat's nose print is unique, like a human fingerprint:", 'How many toes do cats have on their front paws (usually)?'],
      o: [['6–8 hours', '10–12 hours', '13–16 hours', '20+ hours'], ['Pack', 'Clowder', 'Herd', 'Flock'], ['Persian', 'Siamese', 'Maine Coon', 'Bengal'], ['10', '30', '70', '100+'], ['5–10', '25–150', '200–300', '500+'], ['Scottish Fold', 'Siberian', 'Arctic Snow', 'Turkish Van'], ['False', 'True', 'Only in some breeds', 'Not proven'], ['4', '5', '6', 'It varies']]
    },
    bot: {
      fact: ["🐾 बिल्लियों के कान में 32 मांसपेशियां होती हैं!", "🧠 मस्तिष्क 90% इंसान जैसा होता है।"],
      food: ["🍗 बिल्लियाँ मांसाहारी हैं।", "🚫 प्याज, लहसुन, चॉकलेट न दें।"],
      breed: ["🐱 मेन कून: कोमल विशाल।", "😻 फ़ारसी: शांत और सुंदर।"],
      health: ["💊 साल में एक बार पशु चिकित्सक के पास जाएं।", "⚖️ मोटापा एक बड़ी समस्या है।"],
      sleep: ["💤 बिल्लियाँ 12-16 घंटे सोती हैं।", "🌙 वे भोर में सक्रिय होती हैं।"],
      quiz: ["🧠 क्विज़ खेलें और अपने ज्ञान का परीक्षण करें!"],
      game: ["🎮 गेम खेलें और चूहे पकड़ें!"],
      hello: ["😸 म्याऊ! Felinex में आपका स्वागत है।", "🐾 नमस्ते! मैं FeliBot हूँ।"],
      default: ["🤔 मैं समझ नहीं पाया। तथ्य, भोजन या नींद के बारे में पूछें!"]
    }
  },
  ja: {
    videos: ["Simon's Cat — Cat Man Do", "Relaxing Cat ASMR 8hrs", "Bengal Goes Full Chaos", "Hilarious Cat Fails 2024", "Try Not to Laugh — Cats", "Smart Cat Opens Doors", "Viral Cat Shorts Megamix", "Baby Kittens First Day Home", "Simon's Cat — The Box", "Cat vs Cucumber Challenge", "Cutest Kittens Compilation", "Keyboard Cat — The Original"],
    vtags: ["Classic", "Sleep", "Action", "Comedy", "Memes", "Smart", "Shorts", "Kittens", "Animated", "Funny", "Aww", "Legend"],
    gallery: ["Sunset Tabby", "Baby Whiskers", "Sleepy Dreams", "Snow Queen", "Cat Portrait", "Cloud Fluff", "Monochrome", "Morning Yawn", "Persian Royalty", "Galaxy Eyes", "Tiny Paws", "Forest Explorer"],
    b_badges: ["Gentle Giant", "Luxury Class", "Wild Blood", "Super Social", "Iconic Ears", "Hypoallergenic"],
    b_desc: ["最大のイエネコ品種。", "豪華なペルシャ猫。", "野生のエネルギー。", "おしゃべりな猫。", "折れ耳が特徴。", "寒さに強い猫。"],
    b_weight: "体重", b_life: "寿命", b_energy: "エネルギー",
    b_energy_vals: ["高", "低", "最高", "高", "中", "中"],
    f_title: ["100 Sounds", "70% Asleep", "Healing Purr", "Night Vision", "90% Similar", "Nose Prints", "48 km/h", "Gravity Falls"],
    f_text: ["猫は100種類以上の音を出します。", "人生の70％を寝て過ごします。", "ゴロゴロ音は癒し効果があります。", "暗闇でもよく見えます。", "脳は人間と90％似ています。", "鼻の模様はユニークです。", "時速48キロで走ります。", "常に足から着地します。"],
    s_names: ["Royal Salmon Premium", "Laser Turbo Pro 3000", "Cosmic Plush Cave Bed", "Skyscraper Cat Tower", "SilkPaw Self-Groomer", "AquaPurr Water Fountain", "NeonTag GPS Collar", "Felinex Premium Treats"],
    s_desc: ["プレミアムキャットフード。", "レーザーおもちゃ。", "ふわふわのベッド。", "キャットタワー。", "ブラシ。", "自動給水器。", "GPS首輪。", "おやつ。"],
    s_badges: ["ベストセラー", "新商品", "", "-20%", "人気 🔥", "", "テック", "ファンお気に入り"],
    s_cat: ["food", "tech", "beds", "beds", "toys", "tech", "tech", "food"],
    quiz: {
      q: ['猫は1日に平均何時間寝ますか？', '猫の群れは何と呼ばれますか？', '最大のイエネコはどれですか？', '猫は約何種類の音を出せますか？', '猫はどの周波数（Hz）でゴロゴロ言いますか？', '実在しない猫の品種はどれですか？', '猫の鼻紋は人間の指紋のようにユニークです：', '猫の前足の指は通常何本ですか？'],
      o: [['6–8 時間', '10–12 時間', '13–16 時間', '20+ 時間'], ['Pack', 'Clowder', 'Herd', 'Flock'], ['ペルシャ', 'シャム', 'メインクーン', 'ベンガル'], ['10', '30', '70', '100+'], ['5–10', '25–150', '200–300', '500+'], ['スコティッシュフォールド', 'シベリアン', 'アークティックスノー', 'ターキッシュバン'], ['嘘', '本当', '一部の品種のみ', '証明されていない'], ['4', '5', '6', '様々']]
    },
    bot: {
      fact: ["🐾 猫の耳には32の筋肉があります！", "🧠 脳は人間と90％似ています。"],
      food: ["🍗 肉食動物です。", "🚫 チョコやネギ類はダメです。"],
      breed: ["🐱 メインクーン：優しい巨人。", "😻 ペルシャ：王族のような猫。"],
      health: ["💊 年に1回は獣医へ。", "⚖️ 肥満に注意。"],
      sleep: ["💤 12〜16時間寝ます。", "🌙 薄明薄暮性です。"],
      quiz: ["🧠 クイズで知識を試そう！"],
      game: ["🎮 ゲームで遊ぼう！"],
      hello: ["😸 ニャー！ようこそ！", "🐾 こんにちは！FeliBotです。"],
      default: ["🤔 わかりません。事実、食べ物、睡眠について聞いてね！"]
    }
  },
  tr: {
    videos: ["Simon's Cat — Cat Man Do", "Relaxing Cat ASMR 8hrs", "Bengal Goes Full Chaos", "Hilarious Cat Fails 2024", "Try Not to Laugh — Cats", "Smart Cat Opens Doors", "Viral Cat Shorts Megamix", "Baby Kittens First Day Home", "Simon's Cat — The Box", "Cat vs Cucumber Challenge", "Cutest Kittens Compilation", "Keyboard Cat — The Original"],
    vtags: ["Klasik", "Uyku", "Aksiyon", "Komedi", "Mem", "Akıllı", "Kısa", "Yavru", "Animasyon", "Komik", "Tatlı", "Efsane"],
    gallery: ["Sunset Tabby", "Baby Whiskers", "Sleepy Dreams", "Snow Queen", "Cat Portrait", "Cloud Fluff", "Monochrome", "Morning Yawn", "Persian Royalty", "Galaxy Eyes", "Tiny Paws", "Forest Explorer"],
    b_badges: ["Nazik Dev", "Lüks Sınıf", "Vahşi Kan", "Süper Sosyal", "İkonik Kulaklar", "Hipoalerjenik"],
    b_desc: ["En büyük evcil tür.", "Kedi lüksünün zirvesi.", "Asya Leopar kedisi soyu.", "En konuşkan tür.", "Kıvrık kulaklar.", "Antik Rus orman kedisi."],
    b_weight: "Ağırlık", b_life: "Ömür", b_energy: "Enerji",
    b_energy_vals: ["Yüksek", "Düşük", "Ç.Yüksek", "Yüksek", "Orta", "Orta"],
    f_title: ["100 Ses", "70% Uyku", "İyileştirici", "Gece Görüşü", "90% Benzer", "Burun İzi", "48 km/s", "Yerçekimi"],
    f_text: ["Kediler 100'den fazla ses çıkarır.", "Hayatlarının %70'ini uyuyarak geçirirler.", "Mırlama frekansı kemikleri iyileştirir.", "Karanlıkta insanlardan 6 kat iyi görürler.", "Beyinleri insan beynine %90 benzerdir.", "Her kedinin burun izi benzersizdir.", "Saatte 48 km hıza ulaşabilirler.", "Her zaman dört ayak üstüne düşerler."],
    s_names: ["Premium Somon", "Lazer Oyuncak", "Kozmik Yatak", "Kedi Kulesi", "Taranma Fırçası", "Su Pınarı", "GPS Tasma", "Ödül Maması"],
    s_desc: ["Yüksek proteinli.", "360° lazer oyuncak.", "Isıtmalı yatak.", "185cm kedi ağacı.", "Duvar fırçası.", "Sessiz su pınarı.", "Su geçirmez GPS.", "Tavuklu ödül."],
    s_badges: ["Çok Satan", "Yeni", "", "-20%", "Sıcak 🔥", "", "Teknoloji", "Favori"],
    s_cat: ["food", "tech", "beds", "beds", "toys", "tech", "tech", "food"],
    quiz: {
      q: ['Ortalama bir kedi günde kaç saat uyur?', 'Kedi grubuna ne denir?', 'En büyük evcil kedi türü hangisidir?', 'Kediler yaklaşık kaç farklı ses çıkarabilir?', 'Kediler hangi frekansta (Hz) mırlar?', 'Gerçek bir kedi türü olmayan hangisidir?', 'Kedinin burun izi insan parmak izi gibi benzersizdir:', 'Kedilerin ön patilerinde genellikle kaç parmak vardır?'],
      o: [['6–8 saat', '10–12 saat', '13–16 saat', '20+ saat'], ['Sürü', 'Clowder', 'Grup', 'Takım'], ['Persian', 'Siamese', 'Maine Coon', 'Bengal'], ['10', '30', '70', '100+'], ['5–10', '25–150', '200–300', '500+'], ['Scottish Fold', 'Siberian', 'Arctic Snow', 'Turkish Van'], ['Yanlış', 'Doğru', 'Sadece bazı türlerde', 'Kanıtlanmamış'], ['4', '5', '6', 'Değişir']]
    },
    bot: {
      fact: ["🐾 Kedilerin kulaklarında 32 kas vardır!", "🧠 Beyinleri bize %90 benzer."],
      food: ["🍗 Kediler etoburdur.", "🚫 Çikolata ve soğan vermeyin."],
      breed: ["🐱 Maine Coon: Nazik dev.", "😻 Persian: Lüks kedi."],
      health: ["💊 Yılda bir veterinere gidin.", "⚖️ Obezite büyük bir sorundur."],
      sleep: ["💤 Kediler 12-16 saat uyur.", "🌙 Şafakta ve alacakaranlıkta aktiftirler."],
      quiz: ["🧠 Bilgini test etmek için Quize katıl!"],
      game: ["🎮 Arcade bölümünde oyna!"],
      hello: ["😸 Miyav! Hoş geldin.", "🐾 Merhaba! Ben FeliBot."],
      default: ["🤔 Anlamadım. Bilgi, yemek veya uyku sor!"]
    }
  },
  tl: {
    videos: ["Simon's Cat — Cat Man Do", "Relaxing Cat ASMR 8hrs", "Bengal Goes Full Chaos", "Hilarious Cat Fails 2024", "Try Not to Laugh — Cats", "Smart Cat Opens Doors", "Viral Cat Shorts Megamix", "Baby Kittens First Day Home", "Simon's Cat — The Box", "Cat vs Cucumber Challenge", "Cutest Kittens Compilation", "Keyboard Cat — The Original"],
    vtags: ["Classic", "Sleep", "Action", "Comedy", "Memes", "Smart", "Shorts", "Kittens", "Animated", "Funny", "Aww", "Legend"],
    gallery: ["Sunset Tabby", "Baby Whiskers", "Sleepy Dreams", "Snow Queen", "Cat Portrait", "Cloud Fluff", "Monochrome", "Morning Yawn", "Persian Royalty", "Galaxy Eyes", "Tiny Paws", "Forest Explorer"],
    b_badges: ["Gentle Giant", "Luxury Class", "Wild Blood", "Super Social", "Iconic Ears", "Hypoallergenic"],
    b_desc: ["Pinakamalaking pusa.", "Sikat at sosyal.", "Wild energy.", "Maingay na pusa.", "Cute na tenga.", "Siberian cat."],
    b_weight: "Timbang", b_life: "Buhay", b_energy: "Enerhiya",
    b_energy_vals: ["Mataas", "Mababa", "Sobra", "Mataas", "Med", "Med"],
    f_title: ["100 Sounds", "70% Asleep", "Healing Purr", "Night Vision", "90% Similar", "Nose Prints", "48 km/h", "Gravity Falls"],
    f_text: ["May 100+ na tunog ang pusa.", "70% tulog.", "Nakakagaling ang purr.", "Magaling sa gabi.", "90% katulad ng utak natin.", "Unique ang ilong.", "Mabilis tumakbo.", "Laging nakatayo pag bagsak."],
    s_names: ["Royal Salmon Premium", "Laser Turbo Pro 3000", "Cosmic Plush Cave Bed", "Skyscraper Cat Tower", "SilkPaw Self-Groomer", "AquaPurr Water Fountain", "NeonTag GPS Collar", "Felinex Premium Treats"],
    s_desc: ["Cat food.", "Laser toy.", "Kama ng pusa.", "Cat tree.", "Brush.", "Water fountain.", "GPS collar.", "Treats."],
    s_badges: ["Best Seller", "Bago", "", "-20%", "Hot 🔥", "", "Tech", "Sikat"],
    s_cat: ["food", "tech", "beds", "beds", "toys", "tech", "tech", "food"],
    quiz: {
      q: ['Ilang oras natutulog ang pusa?', 'Tawag sa grupo ng pusa?', 'Pinakamalaking pusa?', 'Ilang tunog kaya nila?', 'Frequency ng purr?', 'Hindi totoo na pusa?', 'Unique ang ilong ng pusa:', 'Ilang daliri sa harap?'],
      o: [['6–8 oras', '10–12 oras', '13–16 oras', '20+ oras'], ['Pack', 'Clowder', 'Herd', 'Flock'], ['Persian', 'Siamese', 'Maine Coon', 'Bengal'], ['10', '30', '70', '100+'], ['5–10', '25–150', '200–300', '500+'], ['Scottish Fold', 'Siberian', 'Arctic Snow', 'Turkish Van'], ['Mali', 'Tama', 'Depende', 'Hindi alam'], ['4', '5', '6', 'Depende']]
    },
    bot: {
      fact: ["🐾 32 muscles sa tenga!", "🧠 90% parang tao ang utak."],
      food: ["🍗 Kailangan nila ng karne.", "🚫 Bawal chocolate."],
      breed: ["🐱 Maine Coon: Malaki.", "😻 Persian: Cute."],
      health: ["💊 Dalhin sa vet.", "⚖️ Bawal mataba."],
      sleep: ["💤 12-16 oras tulog.", "🌙 Gising pag madaling araw."],
      quiz: ["🧠 Mag quiz ka!"],
      game: ["🎮 Maglaro sa Arcade!"],
      hello: ["😸 Meow! Welcome.", "🐾 Hi! Ako si FeliBot."],
      default: ["🤔 Ha? Tanong ka ng fact, pagkain o tulog!"]
    }
  },
  ar: {
    videos: ["قط سايمون", "استرخاء القطط 8 ساعات", "فوضى البنغال", "فشل القطط 2024", "حاول ألا تضحك", "قط ذكي", "مقاطع قصيرة", "اليوم الأول للقطط", "قط سايمون - الصندوق", "تحدي الخيار", "ألطف القطط", "القط العازف"],
    vtags: ["كلاسيك", "نوم", "أكشن", "كوميديا", "ميمز", "ذكي", "قصير", "صغار", "أنيميشن", "مضحك", "لطيف", "أسطورة"],
    gallery: ["Sunset Tabby", "Baby Whiskers", "Sleepy Dreams", "Snow Queen", "Cat Portrait", "Cloud Fluff", "Monochrome", "Morning Yawn", "Persian Royalty", "Galaxy Eyes", "Tiny Paws", "Forest Explorer"],
    b_badges: ["عملاق لطيف", "فئة فاخرة", "دم بري", "اجتماعي", "آذان أيقونية", "مضاد للحساسية"],
    b_desc: ["أكبر سلالة محلية. وفاء كالكلاب.", "رمز الفخامة. هادئة ولطيفة.", "طاقة برية من النمور الآسيوية.", "الأكثر صوتاً وتواصلاً.", "معروفة بآذانها المطوية.", "قط الغابة الروسي القديم."],
    b_weight: "الوزن", b_life: "العمر", b_energy: "الطاقة",
    b_energy_vals: ["عالي", "منخفض", "عالي جداً", "عالي", "متوسط", "متوسط"],
    f_title: ["100 صوت", "70% نوم", "خرخرة علاجية", "رؤية ليلية", "90% مشابه", "بصمة الأنف", "48 كم/س", "الجاذبية"],
    f_text: ["تصدر القطط أكثر من 100 صوت مختلف.", "تقضي القطط 70٪ من حياتها في النوم.", "خرخرة القطط تساعد في التئام العظام.", "ترى القطط أفضل بـ 6 مرات من البشر في الظلام.", "دماغ القطط يشبه دماغ الإنسان بنسبة 90٪.", "بصمة أنف كل قطة فريدة من نوعها.", "يمكن للقطط أن تركض بسرعة تصل إلى 48 كم/س.", "تهبط القطط دائمًا على قدميها."],
    s_names: ["سلمون فاخر", "لعبة ليزر", "سرير كهف", "برج قطط", "فرشاة حائط", "نافورة مياه", "طوق GPS", "مكافآت فاخرة"],
    s_desc: ["طعام رطب عالي البروتين.", "لعبة ليزر تلقائية.", "سرير دافئ ومريح.", "برج 185 سم مع 6 مستويات.", "فرشاة تنظيف ذاتي.", "نافورة مياه هادئة.", "تتبع GPS.", "دجاج مجفف."],
    s_badges: ["الأكثر مبيعاً", "جديد", "", "-20%", "شائع 🔥", "", "تقنية", "مفضل"],
    s_cat: ["food", "tech", "beds", "beds", "toys", "tech", "tech", "food"],
    quiz: {
      q: ['كم ساعة تنام القطة في اليوم؟', 'ماذا يسمى قطيع القطط؟', 'ما هي أكبر سلالة قطط منزلية؟', 'كم عدد الأصوات التي يمكن للقطط إصدارها؟', 'بأي تردد تخرخر القطط (هرتز)؟', 'ما هي السلالة غير الحقيقية؟', 'بصمة أنف القطط فريدة مثل بصمة الإنسان:', 'كم عدد أصابع قدم القطط الأمامية عادة؟'],
      o: [['6–8 ساعات', '10–12 ساعة', '13–16 ساعة', '20+ ساعة'], ['Pack', 'Clowder', 'Herd', 'Flock'], ['الشيرازي', 'السيامي', 'الماين كون', 'البنغالي'], ['10', '30', '70', '100+'], ['5–10', '25–150', '200–300', '500+'], ['الطية الاسكتلندية', 'السيبيري', 'الثلج القطبي', 'فان التركي'], ['خطأ', 'صحيح', 'في بعض السلالات فقط', 'غير مثبت'], ['4', '5', '6', 'يختلف']]
    },
    bot: {
      fact: ["🐾 للقطط 32 عضلة في كل أذن!", "🧠 دماغ القطط يشبه الإنسان بنسبة 90%."],
      food: ["🍗 القطط حيوانات لاحمة.", "🚫 لا تطعم القطط الشوكولاتة أبداً."],
      breed: ["🐱 الماين كون: عملاق لطيف.", "😻 الشيرازي: ملكي وهادئ."],
      health: ["💊 قم بزيارة الطبيب البيطري سنوياً.", "⚖️ السمنة مشكلة كبيرة."],
      sleep: ["💤 تنام القطط 12-16 ساعة.", "🌙 القطط تنشط وقت الفجر."],
      quiz: ["🧠 العب الاختبار واختبر معلوماتك!"],
      game: ["🎮 العب لعبة صيد الفئران!"],
      hello: ["😸 مياو! مرحباً بك.", "🐾 أهلاً! أنا FeliBot."],
      default: ["🤔 لم أفهم. اسأل عن طعام أو حقائق!"]
    }
  }
};

let currentLang = localStorage.getItem('language') || 'en';
let shopCategory = 'all';

function setLanguage(lang, playSound = true) {
  currentLang = lang;
  localStorage.setItem('language', lang);

  if (playSound) {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1200, audioCtx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.1);
    } catch (e) { }
  }

  // Handle RTL
  if (lang === 'ar') {
    document.body.dir = 'rtl';
  } else {
    document.body.dir = 'ltr';
  }

  // Update Dropdown UI
  const tInfo = TRANSLATIONS[lang];
  const codeEl = document.getElementById('current-lang-code');
  const flagEl = document.getElementById('current-lang-flag');
  if (codeEl) codeEl.textContent = tInfo.code;
  if (flagEl) flagEl.textContent = tInfo.flag;

  // Active state in dropdown
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('text-pink-400', btn.dataset.lang === lang);
  });

  const els = document.querySelectorAll('[data-i18n]');
  els.forEach(el => {
    el.classList.add('text-fade-out');
  });

  setTimeout(() => {
    els.forEach(el => {
      const key = el.dataset.i18n;
      const t = TRANSLATIONS[lang][key];
      if (t) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') el.placeholder = t;
        else el.innerHTML = t;
      }
      el.classList.remove('text-fade-out');
      el.classList.add('text-fade-in');
      setTimeout(() => el.classList.remove('text-fade-in'), 300);
    });

    renderVideos();
    renderGallery();
    renderBreeds();
    renderFacts();
    renderShop();
    renderCartPanel();
    if (document.getElementById('quiz-container')) {
      if (quizIdx < QUIZ_Q.length) renderQuizQuestion();
      else renderQuizResult();
    }
  }, 150);
}

// ─── IMAGE URLS ──────────────────────────────────────────────────────────────
const CAT_IMGS = {
  orange: 'https://i.pinimg.com/736x/32/59/e7/3259e7308b25528651de440c362b3b56.jpg',
  cute: 'https://i.pinimg.com/736x/60/61/65/606165aa9f4d7eb54b515e359121a4fd.jpg',
  kitten: 'https://i.pinimg.com/736x/04/3f/62/043f62ca51890148d9bb4e71ded6936a.jpg',
  white: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=600&h=600&fit=crop&q=80',
  face: 'https://images.unsplash.com/photo-1495360010541-f48722b34f7d?w=600&h=600&fit=crop&q=80',
  fluffy: 'https://images.unsplash.com/photo-1529778456382-7933b9b4f998?w=600&h=600&fit=crop&q=80',
  bw: 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?w=600&h=600&fit=crop&q=80',
  yawn: 'https://images.unsplash.com/photo-1501820488136-72669149e0d4?w=600&h=600&fit=crop&q=80',
  persian: 'https://images.unsplash.com/photo-1615397323385-28564f33b1e9?w=600&h=600&fit=crop&q=80',
  eyes: 'https://images.unsplash.com/photo-1519052537078-e6302a4968d4?w=600&h=600&fit=crop&q=80',
  baby: 'https://images.unsplash.com/photo-1511044568932-338cba0ad803?w=600&h=600&fit=crop&q=80',
  sleep: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=600&h=600&fit=crop&q=80',
  tabby: 'https://images.unsplash.com/photo-1503777119540-ce54b422baff?w=600&h=600&fit=crop&q=80',
  fallback: 'https://i.pinimg.com/736x/6f/43/3b/6f433b3df1095234206f099f97562f34.jpg',

  bluee: 'https://i.pinimg.com/736x/d6/bd/f5/d6bdf5886a9b6e702b250f92cbd7f8d4.jpg',
  laserr: 'https://i.pinimg.com/736x/f7/ca/aa/f7caaa15295bf0c895bac5a2defb17fd.jpg',
  bedd: 'https://i.pinimg.com/736x/29/fa/86/29fa862cf9bc26ccec14c0e98155cb9e.jpg',
  kittena: 'https://i.pinimg.com/736x/7d/92/94/7d929487c307072190d30aff714bced2.jpg',
  per: 'https://i.pinimg.com/736x/32/4c/db/324cdb0bd571d2e87cf29dcace59714f.jpg',
  bwe: 'https://i.pinimg.com/1200x/33/1a/8e/331a8e5d102edcc2e9ea65231101b5e3.jpg',
  cu: 'https://i.pinimg.com/1200x/f4/bf/8b/f4bf8b0ec2337ca35f2b70c416e767ec.jpg',
  fa: 'https://i.pinimg.com/1200x/bc/ee/56/bcee56542004d99f721c9798a682432e.jpg',

  orangee: 'https://i.pinimg.com/736x/c0/b2/c0/c0b2c0ef02c92ea405074855a15cf0e1.jpg',
  cutee: 'https://i.pinimg.com/736x/90/c6/b2/90c6b209dcb480f889615ac441e29bd5.jpg',
  bww: 'https://i.pinimg.com/736x/85/e6/50/85e6501d3aa71b47829ba5d1910d6117.jpg',
  cuteee: 'https://i.pinimg.com/736x/fa/c2/84/fac284c191afaf83fb2d202b01d7796f.jpg',
  facee: 'https://i.pinimg.com/736x/a0/cb/7b/a0cb7b9f7e7d67d2e894b02d90a41af1.jpg',
  fluffyy: 'https://i.pinimg.com/736x/00/87/ad/0087ad58633719aac98cfc3af311a2cd.jpg',
};
const imgFallback = (el) => { el.onerror = null; el.src = CAT_IMGS.fallback; };

// ─── MUSIC TRACKS ────────────────────────────────────────────────────────────
const TRACKS = [
  { title: 'Lo-Fi Cyberpurrs', artist: 'Felinex Radio', img: CAT_IMGS.orange, src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { title: 'Neon Meow Lounge', artist: 'Kitten Vibes', img: CAT_IMGS.cute, src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { title: 'Purr Synthwave', artist: 'CatBeat 3000', img: CAT_IMGS.fluffy, src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
  { title: 'Midnight Catnip', artist: 'Felinex DJ', img: CAT_IMGS.persian, src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3' },
  { title: 'Galaxy Paws', artist: 'Stardust Cat', img: CAT_IMGS.white, src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3' },
];

// ─── VIDEOS ───────────────────────────────────────────────────────────────────
const VIDEOS = [
  { id: 'w0ffwDYo00Q', likes: '16K', color: 'text-pink-400' },
  { id: 'e38zzHIVnro', likes: '2.7M', color: 'text-cyan-400' },
  { id: 'GbMZZ4bJyrQ', likes: '80K', color: 'text-pink-400' },
  { id: 'tpiyEe_CqB4', likes: '124k', color: 'text-yellow-400' },
  { id: 'v-sOc0j-wQs', likes: '882K', color: 'text-yellow-400' },
  { id: 'JYFIV5NV7m4', likes: '18M', color: 'text-cyan-400' },
  { id: '4z8Hi_uQOkE', likes: '305M', color: 'text-pink-400' },
  { id: 'd7tl_KwxYjo', likes: '761K', color: 'text-pink-400' },
  { id: 'Mem0h161Usk', likes: '1.3M', color: 'text-cyan-400' },
  { id: 'Oi-sVbT6Pdw', likes: '1M', color: 'text-yellow-400' },
  { id: '317jz-PU7Mg', likes: '500k', color: 'text-pink-400' },
  { id: 'J---aiyznGQ', likes: '3.2M', color: 'text-yellow-400' },
];

// ─── GALLERY IMAGES ───────────────────────────────────────────────────────────
const GALLERY = [
  { url: CAT_IMGS.orange, h: 'h-56' },
  { url: CAT_IMGS.kitten, h: 'h-36' },
  { url: CAT_IMGS.sleep, h: 'h-64' },
  { url: CAT_IMGS.white, h: 'h-44' },
  { url: CAT_IMGS.face, h: 'h-52' },
  { url: CAT_IMGS.fluffy, h: 'h-40' },
  { url: CAT_IMGS.bw, h: 'h-60' },
  { url: CAT_IMGS.yawn, h: 'h-36' },
  { url: CAT_IMGS.persian, h: 'h-48' },
  { url: CAT_IMGS.eyes, h: 'h-56' },
  { url: CAT_IMGS.baby, h: 'h-44' },
  { url: CAT_IMGS.tabby, h: 'h-52' },
];

// ─── BREEDS ───────────────────────────────────────────────────────────────────
const BREEDS = [
  { img: CAT_IMGS.orangee, badgeColor: 'text-pink-400 bg-pink-500/20 border-pink-500/30', weight: '8–10kg', life: '12–15yr', energyColor: 'text-pink-400' },
  { img: CAT_IMGS.cutee, badgeColor: 'text-cyan-400 bg-cyan-500/20 border-cyan-500/30', weight: '3–6kg', life: '12–17yr', energyColor: 'text-yellow-400' },
  { img: CAT_IMGS.bww, badgeColor: 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30', weight: '4–7kg', life: '12–16yr', energyColor: 'text-red-400' },
  { img: CAT_IMGS.cuteee, badgeColor: 'text-cyan-400 bg-cyan-500/20 border-cyan-500/30', weight: '3–5kg', life: '12–20yr', energyColor: 'text-pink-400' },
  { img: CAT_IMGS.facee, badgeColor: 'text-pink-400 bg-pink-500/20 border-pink-500/30', weight: '2.5–6kg', life: '11–14yr', energyColor: 'text-green-400' },
  { img: CAT_IMGS.fluffyy, badgeColor: 'text-green-400 bg-green-500/20 border-green-500/30', weight: '5–8kg', life: '12–15yr', energyColor: 'text-green-400' },
];

// ─── FACTS ────────────────────────────────────────────────────────────────────
const FACTS = [
  { icon: '🔊' }, { icon: '💤' }, { icon: '🫀' }, { icon: '👁️' },
  { icon: '🧠' }, { icon: '👃' }, { icon: '⚡' }, { icon: '🪝' },
];

// ─── SHOP ITEMS ───────────────────────────────────────────────────────────────
const SHOP_ITEMS = [
  { id: 'royalsalmon', price: 24.99, badgeColor: 'bg-green-500 text-white', img: CAT_IMGS.bluee, rating: '★★★★★', reviews: '4,821', btnColor: 'bg-catPrimary shadow-[0_0_15px_rgba(236,72,153,0.5)]' },
  { id: 'laserpro', price: 39.99, badgeColor: 'bg-pink-500 text-white', img: CAT_IMGS.laserr, rating: '★★★★☆', reviews: '2,103', btnColor: 'bg-cyan-500 text-black shadow-[0_0_15px_rgba(6,182,212,0.5)]' },
  { id: 'cavebed', price: 59.99, badgeColor: '', img: CAT_IMGS.bedd, rating: '★★★★★', reviews: '6,450', btnColor: 'bg-catPrimary shadow-[0_0_15px_rgba(236,72,153,0.5)]' },
  { id: 'tower', price: 79.99, badgeColor: 'bg-yellow-500 text-black', img: CAT_IMGS.kittena, rating: '★★★★★', reviews: '3,812', btnColor: 'bg-cyan-500 text-black shadow-[0_0_15px_rgba(6,182,212,0.5)]', oldPrice: 99.99 },
  { id: 'groomer', price: 19.99, badgeColor: 'bg-orange-500 text-white', img: CAT_IMGS.per, rating: '★★★★☆', reviews: '1,560', btnColor: 'bg-catPrimary shadow-[0_0_15px_rgba(236,72,153,0.5)]' },
  { id: 'fountain', price: 44.99, badgeColor: '', img: CAT_IMGS.bwe, rating: '★★★★★', reviews: '5,220', btnColor: 'bg-cyan-500 text-black shadow-[0_0_15px_rgba(6,182,212,0.5)]' },
  { id: 'trackercollar', price: 89.99, badgeColor: 'bg-violet-500 text-white', img: CAT_IMGS.cu, rating: '★★★★☆', reviews: '890', btnColor: 'bg-catPrimary shadow-[0_0_15px_rgba(236,72,153,0.5)]' },
  { id: 'snacks', price: 12.99, badgeColor: 'bg-pink-500 text-white', img: CAT_IMGS.fa, rating: '★★★★★', reviews: '9,102', btnColor: 'bg-cyan-500 text-black shadow-[0_0_15px_rgba(6,182,212,0.5)]' },
];

// ─── QUIZ ─────────────────────────────────────────────────────────────────────
const QUIZ_Q = [
  { ans: 2 }, { ans: 1 }, { ans: 2 }, { ans: 3 },
  { ans: 1 }, { ans: 2 }, { ans: 1 }, { ans: 1 },
];

// ─── STATE ────────────────────────────────────────────────────────────────────
let trackIdx = parseInt(localStorage.getItem('felinexTrack') || '0');
let isPlaying = false;
let cart = JSON.parse(localStorage.getItem('felinexCart') || '[]');
let user = JSON.parse(localStorage.getItem('felinexUser') || 'null');
let favorites = JSON.parse(localStorage.getItem('felinexFavs') || '[]');
let shopFavs = JSON.parse(localStorage.getItem('felinexShopFavs') || '[]');
let gameScore = 0;
let highScore = parseInt(localStorage.getItem('felinexHighScore') || '0');
let gameActive = false;
let gameIntervals = [];
let quizIdx = 0;
let quizScore = 0;
let quizAnswers = [];
const audio = new Audio();
let currentProduct = null;

// ─── TOAST ────────────────────────────────────────────────────────────────────
window.felinexToast = function (msg, dur = 3000) {
  const tc = document.getElementById('toast-container');
  if (!tc) return;
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  tc.appendChild(t);
  setTimeout(() => { t.classList.add('toast-out'); setTimeout(() => t.remove(), 400); }, dur);
};

// ─── LOADING SCREEN ───────────────────────────────────────────────────────────
function initLoading() {
  const bar = document.getElementById('loading-bar');
  if (bar) requestAnimationFrame(() => { bar.style.width = '100%'; });
  setTimeout(() => {
    const ls = document.getElementById('loading-screen');
    if (ls) { ls.style.opacity = '0'; ls.style.pointerEvents = 'none'; setTimeout(() => ls.remove(), 700); }
  }, 1400);
};

// ─── FLOATING PAWS ────────────────────────────────────────────────────────────
function spawnPaws() {
  const c = document.getElementById('floating-paws-container');
  if (!c) return;
  const paws = ['🐾', '🐱', '✨', '🌟'];
  function addPaw() {
    const p = document.createElement('span');
    p.className = 'floating-paw';
    p.textContent = paws[Math.floor(Math.random() * paws.length)];
    const size = Math.random() * 1.5 + 0.8;
    p.style.cssText = `left:${Math.random() * 100}%;font-size:${size}rem;animation-duration:${Math.random() * 12 + 8}s;animation-delay:${Math.random() * 5}s
    `;
    c.appendChild(p);
    setTimeout(() => p.remove(), 20000);
  }
  for (let i = 0; i < 10; i++) setTimeout(addPaw, i * 500);
  setInterval(addPaw, 2000);
}

function initScrollFade() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.08 });
  document.querySelectorAll('.fade-in-section').forEach(el => obs.observe(el));
}

// ─── RENDER VIDEO GRID ────────────────────────────────────────────────────────
function renderVideos() {
  const grid = document.getElementById('video-grid');
  if (!grid) return;
  const d = DB_TRANS[currentLang];
  grid.innerHTML = VIDEOS.map((v, i) => `
    <div class="flex flex-col gap-2">
      <div class="video-card relative rounded-2xl overflow-hidden glass-premium group cursor-pointer aspect-video border border-white/5 hover:border-pink-500/40 transition-all"
           data-youtube-id="${v.id}" data-title="${d.videos[i]}">
        <img src="https://img.youtube.com/vi/${v.id}/mqdefault.jpg"
             class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-75 group-hover:brightness-100"
             onerror="imgFallback(this)" alt="${d.videos[i]}"/>
        <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <div class="w-14 h-14 bg-pink-500/90 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(236,72,153,1)]">
            <svg class="w-7 h-7 text-white ml-1" fill="currentColor" viewBox="0 0 20 20"><path d="M4 4l12 6-12 6z"/></svg>
          </div>
        </div>
        <div class="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black to-transparent">
          <p class="text-white font-black text-xs line-clamp-1">${d.videos[i]}</p>
          <span class="${v.color} text-[10px] font-bold uppercase">${d.vtags[i]}</span>
        </div>
      </div>
      <div class="flex justify-between px-1">
        <button class="like-btn flex items-center gap-1.5 text-slate-500 hover:text-pink-500 transition-colors text-xs font-bold" data-idx="${i}">
          <span class="heart-icon">🤍</span><span class="like-count">${v.likes}</span>
        </button>
        <button class="comment-btn flex items-center gap-1.5 text-slate-500 hover:text-cyan-400 transition-colors text-xs font-bold">💬 ${TRANSLATIONS[currentLang].video_comment}</button>
      </div>
    </div>
  `).join('');
}

// ─── RENDER GALLERY ───────────────────────────────────────────────────────────
function renderGallery() {
  const g = document.getElementById('gallery-grid');
  if (!g) return;
  const d = DB_TRANS[currentLang];
  g.innerHTML = GALLERY.map((item, i) => `
    <div class="break-inside-avoid relative group rounded-xl overflow-hidden cursor-pointer border border-white/5 shadow-[0_5px_25px_rgba(0,0,0,0.5)] mb-4 gallery-item" data-src="${item.url}">
      <img src="${item.url}" class="${item.h} w-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-90 group-hover:brightness-110"
           onerror="imgFallback(this)" alt="${d.gallery[i]}"/>
      <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
        <span class="text-white font-black text-xs uppercase tracking-wider">${d.gallery[i]}</span>
      </div>
    </div>
  `).join('');
}

// ─── RENDER BREEDS ────────────────────────────────────────────────────────────
function renderBreeds() {
  const g = document.getElementById('breed-grid');
  if (!g) return;
  const d = DB_TRANS[currentLang];
  const names = ['Maine Coon', 'Persian', 'Bengal', 'Siamese', 'Scottish Fold', 'Siberian'];
  g.innerHTML = BREEDS.map((b, i) => `
    <div class="glass-premium rounded-2xl overflow-hidden border border-white/5 hover:border-pink-500/40 hover:shadow-[0_0_25px_rgba(236,72,153,0.15)] transition-all group">
      <div class="h-44 overflow-hidden">
        <img src="${b.img}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" onerror="imgFallback(this)" alt="${names[i]}"/>
      </div>
      <div class="p-5">
        <div class="flex justify-between items-start mb-2">
          <h3 class="text-lg font-black text-white font-poppins">${names[i]}</h3>
          <span class="px-2 py-0.5 ${b.badgeColor} rounded-full text-[10px] font-black border">${d.b_badges[i]}</span>
        </div>
        <p class="text-slate-400 text-xs leading-relaxed mb-4">${d.b_desc[i]}</p>
        <div class="grid grid-cols-3 gap-2 text-center text-xs">
          <div class="bg-white/5 rounded-lg py-1.5"><p class="font-black text-white text-sm">${b.weight}</p><p class="text-slate-500 text-[10px]">${d.b_weight}</p></div>
          <div class="bg-white/5 rounded-lg py-1.5"><p class="font-black text-cyan-400 text-sm">${b.life}</p><p class="text-slate-500 text-[10px]">${d.b_life}</p></div>
          <div class="bg-white/5 rounded-lg py-1.5"><p class="font-black ${b.energyColor} text-sm">${d.b_energy_vals[i]}</p><p class="text-slate-500 text-[10px]">${d.b_energy}</p></div>
        </div>
      </div>
    </div>
  `).join('');
}

// ─── RENDER FACTS ─────────────────────────────────────────────────────────────
function renderFacts() {
  const g = document.getElementById('facts-grid');
  if (!g) return;
  const d = DB_TRANS[currentLang];
  g.innerHTML = FACTS.map((f, i) => `
    <div class="glass-neon rounded-2xl p-5 hover:scale-[1.02] transition-transform">
      <div class="text-3xl mb-3">${f.icon}</div>
      <h4 class="font-black text-white text-base mb-2">${d.f_title[i]}</h4>
      <p class="text-slate-400 text-xs leading-relaxed">${d.f_text[i]}</p>
    </div>
  `).join('');
}

// ─── RENDER SHOP ──────────────────────────────────────────────────────────────
function renderShop() {
  const g = document.getElementById('shop-grid');
  if (!g) return;
  const d = DB_TRANS[currentLang];

  const items = SHOP_ITEMS.map((item, i) => ({ ...item, name: d.s_names[i], desc: d.s_desc[i], badge: d.s_badges[i], cat: d.s_cat[i], idx: i }));
  const filtered = shopCategory === 'all' ? items : items.filter(x => x.cat === shopCategory);

  g.innerHTML = filtered.map(item => {
    const isFav = shopFavs.includes(item.id);
    return `
    <div class="glass-premium rounded-2xl overflow-hidden border border-white/5 hover:border-pink-500/40 hover:shadow-[0_0_20px_rgba(236,72,153,0.15)] transition-all group flex flex-col shop-item cursor-pointer" data-idx="${item.idx}">
      <div class="h-44 overflow-hidden relative">
        <img src="${item.img}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" onerror="imgFallback(this)" alt="${item.name}"/>
        ${item.badge ? `<div class="absolute top-2 left-2 px-2 py-0.5 ${item.badgeColor} text-[10px] font-black rounded-full uppercase">${item.badge}</div>` : ''}
        <button class="shop-fav-btn absolute top-2 right-2 w-8 h-8 rounded-full glass-premium flex items-center justify-center text-sm border border-white/10 hover:text-red-500 hover:scale-110 transition-all ${isFav ? 'text-red-500' : 'text-white'}" data-id="${item.id}" data-name="${item.name}">
          ${isFav ? '❤️' : '🤍'}
        </button>
      </div>
      <div class="p-4 flex flex-col flex-1 pointer-events-none">
        <h3 class="text-white font-black text-sm mb-1 font-poppins">${item.name}</h3>
        <p class="text-slate-500 text-xs mb-2 leading-relaxed">${item.desc}</p>
        <div class="stars text-xs mb-2">${item.rating} <span class="text-slate-500 text-[10px] ml-1">(${item.reviews})</span></div>
        <div class="flex items-center justify-between mt-auto pt-3 border-t border-white/5">
          <div>
            <span class="text-white font-black text-base">$${item.price.toFixed(2)}</span>
            ${item.oldPrice ? `<span class="text-slate-600 line-through text-xs ml-1">$${item.oldPrice.toFixed(2)}</span>` : ''}
          </div>
          <button class="buy-btn pointer-events-auto px-4 py-1.5 ${item.btnColor} text-white rounded-full text-xs font-black hover:scale-105 transition-transform"
                  data-id="${item.id}" data-name="${item.name}" data-price="${item.price}" data-img="${item.img}">
            ${TRANSLATIONS[currentLang].buy_btn}
          </button>
        </div>
      </div>
    </div>
  `}).join('');
}

// ─── MUSIC PLAYER ─────────────────────────────────────────────────────────────
function loadTrack(idx) {
  localStorage.setItem('felinexTrack', idx);
  const t = TRACKS[idx];
  audio.src = t.src;
  audio.volume = (document.getElementById('volume-slider')?.value || 60) / 100;
  const titleEl = document.getElementById('track-title');
  const artistEl = document.getElementById('track-artist');
  const vinylEl = document.getElementById('player-vinyl');
  if (titleEl) titleEl.textContent = t.title;
  if (artistEl) artistEl.textContent = t.artist;
  if (vinylEl) { vinylEl.src = t.img; vinylEl.onerror = () => { vinylEl.src = CAT_IMGS.fallback; }; }
  const prog = document.getElementById('progress-slider');
  if (prog) prog.value = 0;
}

function playTrack() {
  audio.play().then(() => {
    isPlaying = true; updatePlayerUI(true);
  }).catch(() => { felinexToast('🎵 Click ▶ again to start music (browser policy)'); });
}
function pauseTrack() {
  audio.pause(); isPlaying = false; updatePlayerUI(false);
}
function updatePlayerUI(playing) {
  const btn = document.getElementById('player-toggle');
  const eq = document.getElementById('player-eq');
  const vy = document.getElementById('player-vinyl');
  if (btn) btn.textContent = playing ? '⏸' : '▶';
  if (eq) eq.classList.toggle('music-paused', !playing);
  if (vy) vy.classList.toggle('spin-paused', !playing);
}

function initMusicPlayer() {
  loadTrack(trackIdx);
  const toggle = document.getElementById('player-toggle');
  const prev = document.getElementById('player-prev');
  const next = document.getElementById('player-next');
  const volSl = document.getElementById('volume-slider');
  const progSl = document.getElementById('progress-slider');
  const heroBtn = document.getElementById('hero-player-toggle');

  toggle?.addEventListener('click', () => { isPlaying ? pauseTrack() : playTrack(); });
  heroBtn?.addEventListener('click', () => { isPlaying ? pauseTrack() : playTrack(); });

  prev?.addEventListener('click', () => { trackIdx = (trackIdx - 1 + TRACKS.length) % TRACKS.length; loadTrack(trackIdx); if (isPlaying) playTrack(); });
  next?.addEventListener('click', () => { trackIdx = (trackIdx + 1) % TRACKS.length; loadTrack(trackIdx); if (isPlaying) playTrack(); });

  audio.addEventListener('ended', () => { trackIdx = (trackIdx + 1) % TRACKS.length; loadTrack(trackIdx); playTrack(); });
  audio.addEventListener('timeupdate', () => { if (!audio.duration || isNaN(audio.duration)) return; if (progSl) progSl.value = (audio.currentTime / audio.duration) * 100; });
  progSl?.addEventListener('input', () => { if (audio.duration) audio.currentTime = (progSl.value / 100) * audio.duration; });
  volSl?.addEventListener('input', () => { audio.volume = volSl.value / 100; });
}

// ─── QUIZ ─────────────────────────────────────────────────────────────────────
function initQuiz() {
  const startBtn = document.getElementById('quiz-start-btn');
  startBtn?.addEventListener('click', startQuiz);
}

function startQuiz() {
  quizIdx = 0;
  quizScore = 0;
  quizAnswers = [];
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const container = document.getElementById('quiz-container');
  if (!container) return;
  if (quizIdx >= QUIZ_Q.length) { renderQuizResult(); return; }
  const q = QUIZ_Q[quizIdx];
  const t = DB_TRANS[currentLang].quiz;
  const pct = Math.round((quizIdx / QUIZ_Q.length) * 100);
  container.innerHTML = `
    <div>
      <div class="flex justify-between items-center mb-2">
        <span class="text-xs text-slate-500 font-bold uppercase tracking-wider">Question ${quizIdx + 1} / ${QUIZ_Q.length}</span>
      </div>
      <div class="w-full h-1.5 bg-white/10 rounded-full mb-6 overflow-hidden">
        <div class="h-full bg-gradient-to-r from-pink-500 to-cyan-400 rounded-full transition-all duration-700" style="width:${pct}%"></div>
      </div>
      <h3 class="text-lg font-black text-white mb-6 leading-snug">${t.q[quizIdx]}</h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        ${t.o[quizIdx].map((opt, i) => `
          <button class="quiz-opt w-full text-left px-5 py-3.5 glass-premium border border-white/10 rounded-xl text-sm font-bold text-white hover:border-pink-500/60 hover:shadow-[0_0_15px_rgba(236,72,153,0.3)] transition-all" data-opt="${i}">
            <span class="text-pink-500 font-black mr-2">${String.fromCharCode(65 + i)}.</span> ${opt}
          </button>
        `).join('')}
      </div>
    </div>
  `;
  container.querySelectorAll('.quiz-opt').forEach(btn => {
    btn.addEventListener('click', (e) => {
      // Disable all buttons immediately
      container.querySelectorAll('.quiz-opt').forEach(b => b.disabled = true);
      handleQuizAnswer(parseInt(btn.dataset.opt), btn);
    });
  });
}

function handleQuizAnswer(selected, btnEl) {
  const q = QUIZ_Q[quizIdx];
  const correct = selected === q.ans;

  if (correct) { quizScore++; }
  quizAnswers.push(selected);

  quizIdx++;
  setTimeout(renderQuizQuestion, 200);
}

function renderQuizResult() {
  const container = document.getElementById('quiz-container');
  if (!container) return;
  const pct = Math.round((quizScore / QUIZ_Q.length) * 100);
  const emoji = pct === 100 ? '🏆' : pct >= 62 ? '😺' : '😿';
  const wrongCount = QUIZ_Q.length - quizScore;

  container.innerHTML = `
    <div class="text-center py-4">
      <div class="text-6xl mb-4">${emoji}</div>
      <h3 class="text-3xl font-black text-white mb-2 font-poppins">${quizScore} / ${QUIZ_Q.length} Correct</h3>
      
      <div class="glass-premium rounded-2xl p-6 border border-white/5 max-w-md mx-auto text-left space-y-3 mb-6">
        <div class="flex justify-between border-b border-white/5 pb-2">
          <span class="text-slate-400 font-bold text-sm">Total Questions:</span>
          <span class="text-white font-black text-sm">${QUIZ_Q.length}</span>
        </div>
        <div class="flex justify-between border-b border-white/5 pb-2">
          <span class="text-slate-400 font-bold text-sm">Score / Correct Answers:</span>
          <span class="text-green-400 font-black text-sm">${quizScore}</span>
        </div>
        <div class="flex justify-between border-b border-white/5 pb-2">
          <span class="text-slate-400 font-bold text-sm">Wrong Answers:</span>
          <span class="text-red-400 font-black text-sm">${wrongCount}</span>
        </div>
        <div class="flex justify-between pt-1">
          <span class="text-slate-400 font-bold text-sm">Percentage:</span>
          <span class="text-pink-400 font-black text-sm">${pct}%</span>
        </div>
      </div>
      
      <div class="w-full h-3 bg-white/10 rounded-full mb-6 mt-2 overflow-hidden max-w-md mx-auto">
        <div class="h-full bg-gradient-to-r from-pink-500 to-cyan-400 rounded-full transition-all duration-1000" style="width:${pct}%"></div>
      </div>
      
      <div class="mt-8">
        <button onclick="startQuiz()" class="px-10 py-3.5 bg-catPrimary text-white font-black rounded-full uppercase tracking-widest hover:scale-105 transition-transform shadow-[0_0_25px_rgba(236,72,153,0.6)]">🔄 Restart Quiz</button>
      </div>
    </div>
  `;
}

// ─── ARCADE GAME ──────────────────────────────────────────────────────────────
function initGame() {
  document.getElementById('start-game-btn')?.addEventListener('click', startGame);
  document.getElementById('stop-game-btn')?.addEventListener('click', stopGame);
  document.getElementById('restart-game-btn')?.addEventListener('click', restartGame);
  updateGameScore();
}

function startGame() {
  gameScore = 0;
  gameActive = true;
  updateGameScore();
  const area = document.getElementById('game-area');
  if (!area) return;
  area.innerHTML = '';
  document.getElementById('start-game-btn')?.classList.add('hidden');
  document.getElementById('stop-game-btn')?.classList.remove('hidden');
  document.getElementById('restart-game-btn')?.classList.add('hidden');

  const spawn = setInterval(() => {
    if (!gameActive) { clearInterval(spawn); return; }
    spawnTarget(area);
  }, 700);
  gameIntervals.push(spawn);
}

function stopGame() {
  gameActive = false;
  gameIntervals.forEach(clearInterval);
  gameIntervals = [];
  const area = document.getElementById('game-area');
  if (area) area.querySelectorAll('.game-target').forEach(el => el.remove());
  document.getElementById('stop-game-btn')?.classList.add('hidden');
  document.getElementById('restart-game-btn')?.classList.remove('hidden');
  if (gameScore > highScore) {
    highScore = gameScore;
    localStorage.setItem('felinexHighScore', highScore.toString());
    felinexToast(`🏆 New High Score: ${highScore}!`);
  } else {
    felinexToast(`🎮 Game over! Score: ${gameScore}`);
  }
}

function restartGame() {
  document.getElementById('restart-game-btn')?.classList.add('hidden');
  startGame();
}

function spawnTarget(area) {
  const t = document.createElement('div');
  t.className = 'game-target';
  t.textContent = Math.random() > 0.2 ? '🐭' : '🐟';
  const maxX = area.clientWidth - 60;
  const maxY = area.clientHeight - 60;
  t.style.left = Math.random() * maxX + 'px';
  t.style.top = Math.random() * maxY + 'px';
  t.addEventListener('click', (e) => {
    if (!gameActive) return;
    gameScore++; updateGameScore();
    const hit = document.createElement('div');
    hit.className = 'hit-effect'; hit.textContent = '+1 🐾';
    hit.style.left = t.style.left; hit.style.top = t.style.top;
    hit.style.color = '#ec4899'; hit.style.fontWeight = '900';
    area.appendChild(hit);
    setTimeout(() => hit.remove(), 500);
    t.remove();
  });
  area.appendChild(t);
  const rm = setTimeout(() => t.remove(), 2000);
  gameIntervals.push(rm);
}

function updateGameScore() {
  const el = document.getElementById('game-score');
  if (el) el.innerHTML = `${gameScore} <span class="text-xs text-slate-500 font-normal ml-1">(Best: ${highScore})</span>`;
}

// ─── AUTH ─────────────────────────────────────────────────────────────────────

// Default avatar SVG (cat emoji placeholder)
const DEFAULT_AVATAR = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='.9em' font-size='90'%3E%F0%9F%90%B1%3C/text%3E%3C/svg%3E";

function getUsers() {
  let users = [];
  try {
    users = JSON.parse(localStorage.getItem('felinexUsers') || '[]');
  } catch (e) {
    users = [];
  }
  if (!Array.isArray(users)) {
    users = [];
  }

  // Normalize and clean
  let cleaned = [];
  let seenEmails = new Set();
  for (let u of users) {
    if (!u || typeof u !== 'object' || !u.email) continue;
    const emailNorm = u.email.trim().toLowerCase();
    if (seenEmails.has(emailNorm)) continue;
    seenEmails.add(emailNorm);

    cleaned.push({
      id: u.id || 'usr_' + Math.random().toString(36).substr(2, 9),
      name: u.name || u.username || emailNorm.split('@')[0],
      email: emailNorm,
      password: u.password || '',
      avatar: u.avatar || DEFAULT_AVATAR,
      createdAt: u.createdAt || u.since || new Date().toISOString()
    });
  }

  localStorage.setItem('felinexUsers', JSON.stringify(cleaned));
  return cleaned;
}

function saveUsers(users) {
  let cleaned = [];
  let seenEmails = new Set();
  for (let u of users) {
    if (!u || typeof u !== 'object' || !u.email) continue;
    const emailNorm = u.email.trim().toLowerCase();
    if (seenEmails.has(emailNorm)) continue;
    seenEmails.add(emailNorm);

    cleaned.push({
      id: u.id || 'usr_' + Math.random().toString(36).substr(2, 9),
      name: u.name || u.username || emailNorm.split('@')[0],
      email: emailNorm,
      password: u.password || '',
      avatar: u.avatar || DEFAULT_AVATAR,
      createdAt: u.createdAt || u.since || new Date().toISOString()
    });
  }
  localStorage.setItem('felinexUsers', JSON.stringify(cleaned));
}

function updateAuthUI() {
  const authBtn = document.getElementById('nav-auth-btn');
  const profileWrap = document.getElementById('nav-profile-wrap');
  const profileDiv = document.getElementById('cloud-profile-info');
  const t = TRANSLATIONS[currentLang];

  if (user) {
    // Hide Sign In, show avatar — use inline style to override any CSS class
    if (authBtn) {
      authBtn.style.display = 'none';
      authBtn.classList.add('hidden');
    }
    if (profileWrap) {
      profileWrap.style.display = '';
      profileWrap.classList.remove('hidden');
    }

    // Update navbar avatar
    const navImg = document.getElementById('nav-avatar-img');
    const ddImg = document.getElementById('dd-avatar');
    const ddName = document.getElementById('dd-username');
    const ddEmail = document.getElementById('dd-email');
    const avatarSrc = user.avatar || DEFAULT_AVATAR;

    if (navImg) navImg.src = avatarSrc;
    if (ddImg) ddImg.src = avatarSrc;
    if (ddName) ddName.textContent = user.name || user.username || user.email;
    if (ddEmail) ddEmail.textContent = user.email;

    // Cloud section profile
    if (profileDiv) {
      profileDiv.innerHTML = `
        <p class="text-xs font-bold uppercase tracking-[0.3em] text-pink-400 mb-1">Connected</p>
        <h2 class="text-xl font-black text-white mb-1 font-poppins break-all">${user.name || user.username || user.email}</h2>
        <p class="text-slate-500 text-xs mb-4">Member since ${user.createdAt || user.since || ''}</p>
        <button data-action="logout" class="px-5 py-2 glass-neon text-pink-400 border border-pink-500/40 rounded-full font-black text-xs hover:bg-pink-500/20 transition-colors uppercase tracking-wider">
          ${t.nav_logout}
        </button>
      `;
    }
    // Also update cloud avatar img
    const profileAvatarEl = document.getElementById('profile-avatar');
    if (profileAvatarEl) profileAvatarEl.src = avatarSrc;

    renderFavorites();
  } else {
    // Show Sign In, hide avatar — use inline style to override any CSS class
    if (authBtn) {
      authBtn.style.display = '';
      authBtn.classList.remove('hidden');
    }
    if (profileWrap) {
      profileWrap.style.display = 'none';
      profileWrap.classList.add('hidden');
    }

    // Hide dropdown if open
    const dropdown = document.getElementById('nav-profile-dropdown');
    if (dropdown) dropdown.classList.add('hidden');

    if (profileDiv) {
      profileDiv.innerHTML = `
        <p class="text-xs font-bold uppercase tracking-[0.3em] text-slate-500 mb-2">${t.cloud_not_connected}</p>
        <h2 class="text-2xl font-black text-white mb-2 font-poppins">${t.cloud_guest}</h2>
        <p class="text-slate-500 text-sm mb-5">${t.cloud_signin_sub}</p>
        <button data-action="open-login" class="px-6 py-2 bg-pink-500 text-white rounded-full font-black text-sm hover:bg-pink-400 transition-colors shadow-[0_0_20px_rgba(236,72,153,0.4)]">${t.nav_signin}</button>
      `;
    }
    const profileAvatarEl = document.getElementById('profile-avatar');
    if (profileAvatarEl) profileAvatarEl.src = DEFAULT_AVATAR;
  }
}

// Called after successful login/register
function doLogin(userObj) {
  user = {
    id: userObj.id || 'usr_' + Math.random().toString(36).substr(2, 9),
    name: userObj.name || userObj.username || userObj.email.split('@')[0],
    email: userObj.email,
    avatar: userObj.avatar || DEFAULT_AVATAR,
    createdAt: userObj.createdAt || userObj.since || new Date().toISOString()
  };
  user.username = user.name;
  user.since = user.createdAt;

  localStorage.setItem('felinexUser', JSON.stringify(user));
  updateAuthUI();
  updateCartBadge();
  felinexToast(`🐱 Welcome, ${user.name}!`);
  closeModal(document.getElementById('login-modal'));
  closeModal(document.getElementById('google-picker-modal'));
  closeModal(document.getElementById('facebook-login-modal'));
}

function doLogout() {
  user = null;
  localStorage.removeItem('felinexUser');
  updateAuthUI();
  felinexToast(TRANSLATIONS[currentLang].logout_msg);
}

// ─── AUTH TAB SWITCHING ────────────────────────────────────────────────────────
function switchAuthTab(tab) {
  const loginPanel = document.getElementById('auth-panel-login');
  const registerPanel = document.getElementById('auth-panel-register');
  const tabLogin = document.getElementById('tab-login');
  const tabRegister = document.getElementById('tab-register');

  if (tab === 'login') {
    loginPanel?.classList.remove('hidden');
    registerPanel?.classList.add('hidden');
    tabLogin?.classList.replace('text-slate-500', 'text-white');
    tabLogin?.classList.replace('border-transparent', 'border-pink-500');
    tabRegister?.classList.replace('text-white', 'text-slate-500');
    tabRegister?.classList.replace('border-pink-500', 'border-transparent');
  } else {
    registerPanel?.classList.remove('hidden');
    loginPanel?.classList.add('hidden');
    tabRegister?.classList.replace('text-slate-500', 'text-white');
    tabRegister?.classList.replace('border-transparent', 'border-pink-500');
    tabLogin?.classList.replace('text-white', 'text-slate-500');
    tabLogin?.classList.replace('border-pink-500', 'border-transparent');
  }
}

// ─── REGISTER ─────────────────────────────────────────────────────────────────
let pendingRegisterAvatar = '';

function handleRegister() {
  const username = document.getElementById('reg-username')?.value.trim();
  const email = document.getElementById('reg-email')?.value.trim().toLowerCase();
  const password = document.getElementById('reg-password')?.value;
  const errEl = document.getElementById('register-error');

  if (!username) { if (errEl) errEl.textContent = '⚠️ Please enter a username.'; return; }
  if (!email || !email.includes('@')) { if (errEl) errEl.textContent = '⚠️ Please enter a valid email.'; return; }
  if (!password || password.length < 6) { if (errEl) errEl.textContent = '⚠️ Password must be at least 6 characters.'; return; }

  const users = getUsers();
  if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
    if (errEl) errEl.textContent = '⚠️ This email is already registered.'; return;
  }

  const avatar = pendingRegisterAvatar || DEFAULT_AVATAR;
  let savedPassword = password;
  try { savedPassword = btoa(password); } catch (e) { }

  const newUser = {
    id: 'usr_' + Math.random().toString(36).substr(2, 9),
    name: username,
    email: email,
    password: savedPassword,
    avatar: avatar,
    createdAt: new Date().toISOString()
  };
  users.push(newUser);
  saveUsers(users);

  if (errEl) errEl.textContent = '';
  pendingRegisterAvatar = '';

  doLogin(newUser);
}

// ─── LOGIN VALIDATION ─────────────────────────────────────────────────────────
function handleLogin() {
  const emailInput = document.getElementById('login-email');
  const passwordInput = document.getElementById('login-password');
  const email = emailInput?.value.trim().toLowerCase();
  const password = passwordInput?.value;
  const errEl = document.getElementById('login-error');
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS['en'];

  // Clear errors on input
  emailInput.addEventListener('input', () => { if (errEl) errEl.textContent = ''; }, { once: true });
  passwordInput.addEventListener('input', () => { if (errEl) errEl.textContent = ''; }, { once: true });

  if (!email || !email.includes('@')) { if (errEl) errEl.textContent = t.invalid_email || '⚠️ Please enter a valid email.'; return; }
  if (!password) { if (errEl) errEl.textContent = t.fill_fields || '⚠️ Please enter your password.'; return; }

  const users = getUsers();
  const found = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (!found) { if (errEl) errEl.textContent = '❌ Account not found'; return; }

  let pwMatch = false;
  try { if (found.password === btoa(password)) pwMatch = true; } catch (e) { }
  if (found.password === password) pwMatch = true;

  if (!pwMatch) { if (errEl) errEl.textContent = '❌ Incorrect password'; return; }

  if (errEl) errEl.textContent = '';
  doLogin(found);
}

// ─── GOOGLE PICKER ────────────────────────────────────────────────────────────
function showGooglePicker() {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS['en'];

  if (typeof google === 'undefined' || !google.accounts) {
    felinexToast(t.auth_error || "Google Auth not loaded. Check connection.");
    return;
  }

  const client = google.accounts.oauth2.initTokenClient({
    client_id: 'YOUR_GOOGLE_CLIENT_ID',
    scope: 'https://www.googleapis.com/auth/userinfo.profile https://www.googleapis.com/auth/userinfo.email',
    callback: (tokenResponse) => {
      if (tokenResponse && tokenResponse.access_token) {
        fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
          headers: { Authorization: `Bearer ${tokenResponse.access_token}` }
        })
          .then(res => res.json())
          .then(userInfo => {
            handleGoogleLoginResponse(userInfo);
          })
          .catch(err => {
            console.error("Failed to fetch Google user info", err);
            felinexToast("Failed to fetch Google profile.");
          });
      }
    },
  });

  client.requestAccessToken();
}

function handleGoogleLoginResponse(userInfo) {
  const { name, email, picture, sub } = userInfo;
  const emailNorm = email.trim().toLowerCase();

  const users = getUsers();
  let found = users.find(u => u.email.toLowerCase() === emailNorm);

  if (found) {
    found.name = name;
    found.avatar = picture || found.avatar || DEFAULT_AVATAR;
    found.googleId = sub;
    saveUsers(users);
  } else {
    const newUser = {
      id: 'usr_' + Math.random().toString(36).substr(2, 9),
      name: name,
      email: emailNorm,
      password: 'google-oauth-' + sub,
      avatar: picture || DEFAULT_AVATAR,
      createdAt: new Date().toISOString(),
      googleId: sub
    };
    users.push(newUser);
    saveUsers(users);
    found = newUser;
  }

  doLogin(found);
}

// ─── FACEBOOK LOGIN ───────────────────────────────────────────────────────────
function handleFacebookLogin() {
  const emailInput = document.getElementById('fb-email');
  const passwordInput = document.getElementById('fb-password');
  const email = emailInput?.value.trim().toLowerCase();
  const password = passwordInput?.value;
  const errEl = document.getElementById('fb-error');

  if (!email || !email.includes('@')) { if (errEl) errEl.textContent = '⚠️ Please enter a valid email.'; return; }
  if (!password || password.length < 6) { if (errEl) errEl.textContent = '⚠️ Password must be at least 6 characters.'; return; }

  const users = getUsers();
  const found = users.find(u => u.email.toLowerCase() === email.toLowerCase());

  if (found) {
    let pwMatch = false;
    try { if (found.password === btoa(password)) pwMatch = true; } catch (e) { }
    if (found.password === password) pwMatch = true;

    if (!pwMatch) { if (errEl) errEl.textContent = '❌ Incorrect password.'; return; }
    if (errEl) errEl.textContent = '';
    doLogin(found);
  } else {
    const username = email.split('@')[0];
    const fbAvatar = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%231877F2'/%3E%3Ctext y='.9em' font-size='60' x='20'%3EF%3C/text%3E%3C/svg%3E";
    let savedPassword = password;
    try { savedPassword = btoa(password); } catch (e) { }
    const newUser = {
      id: 'usr_' + Math.random().toString(36).substr(2, 9),
      name: username,
      email: email,
      password: savedPassword,
      avatar: fbAvatar,
      createdAt: new Date().toISOString()
    };
    users.push(newUser);
    saveUsers(users);
    if (errEl) errEl.textContent = '';
    doLogin(newUser);
  }
}

// ─── EDIT PROFILE ─────────────────────────────────────────────────────────────
let pendingEditAvatar = '';

function openEditProfile() {
  if (!user) return;
  const editUsername = document.getElementById('edit-username');
  const editPreview = document.getElementById('edit-avatar-preview');
  if (editUsername) editUsername.value = user.name || user.username || '';
  if (editPreview) editPreview.src = user.avatar || DEFAULT_AVATAR;
  pendingEditAvatar = user.avatar || DEFAULT_AVATAR;

  // Close dropdown
  document.getElementById('nav-profile-dropdown')?.classList.add('hidden');
  openModal(document.getElementById('edit-profile-modal'));
}

function handleEditProfileSave() {
  const newUsername = document.getElementById('edit-username')?.value.trim();
  if (!newUsername) { felinexToast('⚠️ Username cannot be empty.'); return; }

  const newAvatar = pendingEditAvatar || user.avatar || DEFAULT_AVATAR;

  // Update in users array
  const users = getUsers();
  const idx = users.findIndex(u => u.email.toLowerCase() === user.email.toLowerCase());
  if (idx !== -1) {
    users[idx].name = newUsername;
    users[idx].username = newUsername;
    users[idx].avatar = newAvatar;
    saveUsers(users);
  }

  // Update session
  user.name = newUsername;
  user.username = newUsername;
  user.avatar = newAvatar;
  localStorage.setItem('felinexUser', JSON.stringify(user));

  updateAuthUI();
  pendingEditAvatar = '';
  closeModal(document.getElementById('edit-profile-modal'));
  felinexToast('✅ Profile updated!');
}

// ─── CART ─────────────────────────────────────────────────────────────────────
function addToCart(id, name, price, img) {
  const existing = cart.find(i => i.id === id);
  if (existing) { existing.qty++; }
  else { cart.push({ id, name, price: parseFloat(price), img, qty: 1 }); }
  saveCart(); updateCartBadge();
  felinexToast(`${TRANSLATIONS[currentLang].added_to_cart} ${name}`);
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart(); updateCartBadge(); renderCartPanel();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { removeFromCart(id); return; }
  saveCart(); renderCartPanel(); updateCartBadge();
}

function saveCart() { localStorage.setItem('felinexCart', JSON.stringify(cart)); }

function updateCartBadge() {
  const badge = document.getElementById('cart-count');
  const total = cart.reduce((s, i) => s + i.qty, 0);
  if (!badge) return;
  if (total > 0) { badge.textContent = total; badge.classList.remove('hidden'); }
  else { badge.classList.add('hidden'); }
}

function openCartPanel() {
  document.getElementById('cart-panel')?.classList.add('is-open');
  document.getElementById('cart-overlay')?.classList.add('is-open');
  document.body.classList.add('modal-open');
  renderCartPanel();
}
function closeCartPanel() {
  document.getElementById('cart-panel')?.classList.remove('is-open');
  document.getElementById('cart-overlay')?.classList.remove('is-open');
  document.body.classList.remove('modal-open');
}

function renderCartPanel() {
  const list = document.getElementById('cart-items');
  const total = document.getElementById('cart-total');
  const t = TRANSLATIONS[currentLang];
  if (!list) return;
  if (cart.length === 0) {
    list.innerHTML = `<div class="text-center py-16 text-slate-600">
      <div class="text-5xl mb-4">🛒</div>
      <p class="font-black uppercase tracking-wider">${t.cart_empty_text}</p>
      <p class="text-sm mt-2">${t.cart_empty_subtext}</p>
    </div>`;
  } else {
    list.innerHTML = cart.map(item => `
      <div class="flex gap-3 glass-premium rounded-xl p-3 border border-white/5">
        <img src="${item.img}" class="w-14 h-14 rounded-lg object-cover flex-shrink-0" onerror="imgFallback(this)" alt="${item.name}"/>
        <div class="flex-1 min-w-0">
          <p class="text-white font-black text-xs truncate">${item.name}</p>
          <p class="text-pink-400 font-black text-sm">$${item.price.toFixed(2)}</p>
          <div class="flex items-center gap-2 mt-1.5">
            <button class="cart-qty-btn w-6 h-6 bg-white/10 rounded-full text-white text-sm font-black hover:bg-pink-500/50 transition-colors" data-id="${item.id}" data-delta="-1">−</button>
            <span class="text-white font-black text-sm w-5 text-center">${item.qty}</span>
            <button class="cart-qty-btn w-6 h-6 bg-white/10 rounded-full text-white text-sm font-black hover:bg-cyan-500/50 transition-colors" data-id="${item.id}" data-delta="1">+</button>
          </div>
        </div>
        <button class="cart-remove-btn text-slate-500 hover:text-red-400 transition-colors font-black text-lg self-start flex-shrink-0" data-id="${item.id}">✕</button>
      </div>
    `).join('');
  }
  const grandTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  if (total) total.textContent = `$${grandTotal.toFixed(2)}`;
}

// ─── FAVORITES ────────────────────────────────────────────────────────────────
function toggleFavorite(id, title) {
  const idx = favorites.indexOf(id);
  if (idx > -1) { favorites.splice(idx, 1); felinexToast('💔 Removed'); }
  else { favorites.push(id); felinexToast('❤️ Saved!'); }
  localStorage.setItem('felinexFavs', JSON.stringify(favorites));
  renderFavorites();
}

function toggleShopFav(id, name) {
  const idx = shopFavs.indexOf(id);
  if (idx > -1) { shopFavs.splice(idx, 1); felinexToast(`💔 Removed ${name}`); }
  else { shopFavs.push(id); felinexToast(`❤️ Saved ${name}`); }
  localStorage.setItem('felinexShopFavs', JSON.stringify(shopFavs));
  renderShop();
}

function renderFavorites() {
  const list = document.getElementById('favorites-list');
  if (!list) return;
  if (favorites.length === 0) {
    list.innerHTML = `<li class="text-slate-600 text-sm text-center py-6">No saved items yet.</li>`;
    return;
  }
  const d = DB_TRANS[currentLang];
  list.innerHTML = favorites.map(id => {
    const vIdx = VIDEOS.findIndex(v => v.id === id);
    const v = VIDEOS[vIdx];
    if (!v) return '';
    const title = d.videos[vIdx];
    return `<li class="flex items-center gap-3 glass-premium p-3 rounded-xl border border-white/5">
      <img src="https://img.youtube.com/vi/${v.id}/default.jpg" class="w-12 h-9 object-cover rounded-lg" onerror="imgFallback(this)" alt="${title}"/>
      <div class="flex-1 min-w-0">
        <p class="text-white font-bold text-xs truncate">${title}</p>
        <p class="${v.color} text-[10px] font-bold uppercase">${d.vtags[vIdx]}</p>
      </div>
      <button onclick="toggleFavorite('${v.id}','${title.replace(/'/g, '')}')" class="text-slate-600 hover:text-red-400 transition-colors font-black text-base">✕</button>
    </li>`;
  }).join('');
}

// ─── CHATBOT ──────────────────────────────────────────────────────────────────
function initChatbot() {
  document.getElementById('chat-toggle')?.addEventListener('click', () => {
    document.getElementById('chat-window')?.classList.toggle('is-open');
  });
  document.getElementById('chat-close')?.addEventListener('click', () => {
    document.getElementById('chat-window')?.classList.remove('is-open');
  });
  document.getElementById('chat-send')?.addEventListener('click', sendBotMessage);
  document.getElementById('chat-input')?.addEventListener('keydown', e => { if (e.key === 'Enter') sendBotMessage(); });
}

function sendBotMessage() {
  const input = document.getElementById('chat-input');
  const content = document.getElementById('chat-content');
  if (!input || !content) return;
  const msg = input.value.trim();
  if (!msg) return;
  input.value = '';

  const uBubble = document.createElement('div');
  uBubble.className = 'self-end glass-neon p-3 rounded-xl rounded-br-sm max-w-[85%] text-white text-xs border border-pink-400/20 ml-auto';
  uBubble.textContent = msg;
  content.appendChild(uBubble);

  const typing = document.createElement('div');
  typing.className = 'glass-premium p-3 rounded-xl rounded-bl-sm max-w-[85%] text-slate-400 text-xs border border-white/10';
  typing.innerHTML = '<div class="typing-dots"><span></span><span></span><span></span></div>';
  content.appendChild(typing);
  content.scrollTop = content.scrollHeight;

  setTimeout(() => {
    typing.remove();
    const key = getBotKey(msg.toLowerCase());
    let responses = DB_TRANS[currentLang]?.bot?.[key];

    if (!responses) {
      if (currentLang === 'en') {
        responses = [
          "That's interesting! Tell me more.",
          "I'm FeliBot, I mostly know about cats! 🐾",
          "Meow! I can help you with cat facts, breeds, and shop items.",
          "Fascinating! Meow! 😸",
          "Can we talk about tuna instead? 🐟",
          "I'm not sure, but I love taking naps! 💤"
        ];
      } else {
        responses = DB_TRANS[currentLang].bot['default'].map(r => r + (Math.random() > 0.5 ? ' 🐾' : ' 😸'));
      }
    }

    const reply = responses[Math.floor(Math.random() * responses.length)];
    const bBubble = document.createElement('div');
    bBubble.className = 'glass-premium p-3 rounded-xl rounded-bl-sm max-w-[85%] text-white text-xs border border-cyan-400/20';
    bBubble.textContent = reply;
    content.appendChild(bBubble);
    content.scrollTop = content.scrollHeight;
  }, 900);
}

function getBotKey(msg) {
  if (/(fact|know|science|fakt|bilim|haqida|факт|знание|наука|사실|तथ्य|事実|bilgi|kaalaman|حقائق)/.test(msg)) return 'fact';
  if (/(food|eat|diet|ovqat|yemak|еда|корм|питание|음식|भोजन|食事|mama|pagkain|طعام)/.test(msg)) return 'food';
  if (/(breed|zot|zoti|порода|виды|품종|नस्लें|品種|tür|lahi|سلالات)/.test(msg)) return 'breed';
  if (/(health|vet|salomat|kasal|здоров|вет|болезнь|건강|स्वास्थ्य|健康|sağlık|kalusugan|صحة)/.test(msg)) return 'health';
  if (/(sleep|nap|uyqu|uxla|сон|спать|수면|नींद|睡眠|uyku|tulog|نوم)/.test(msg)) return 'sleep';
  if (/(quiz|test|savol|viktorina|тест|квиз|퀴즈|क्विज़|クイズ|pagsusulit|اختبار)/.test(msg)) return 'quiz';
  if (/(game|arcade|play|o'yin|o'yna|игра|играть|게임|गेम|ゲーム|oyun|laro|لعبة)/.test(msg)) return 'game';
  if (/(hi|hello|hey|salom|meow|привет|здрав|안녕|नमस्ते|こんにちは|merhaba|مرحباً)/.test(msg)) return 'hello';

  if (/(time|soat|время|시간|saat|oras|وقت)/.test(msg)) return 'default';
  if (/(weather|ob-havo|погода|날씨|hava|panahon|طقس)/.test(msg)) return 'default';
  if (/(name|ism|имя|이름|ad|pangalan|اسم|who)/.test(msg)) return 'hello';

  return 'default';
}

// ─── MODALS ───────────────────────────────────────────────────────────────────
function openModal(el) {
  if (!el) return;
  el.classList.add('is-open');
  document.body.classList.add('modal-open');
}
function closeModal(el) {
  if (!el) return;
  el.classList.remove('is-open');
  if (!document.querySelector('.modal-overlay.is-open')) {
    document.body.classList.remove('modal-open');
  }

  if (!document.querySelector('.modal-overlay.is-open')) document.body.classList.remove('modal-open');
  const iframe = el.querySelector('iframe');
  if (iframe) iframe.src = '';
}

function openProductDetail(idx) {
  // Tarjima (language data)
  const d = DB_TRANS[currentLang];

  // Mahsulotni olish
  const item = SHOP_ITEMS[idx];

  // currentProduct obyektini yaratish
  currentProduct = {
    ...item,
    name: d.s_names[idx],
    desc: d.s_desc[idx],
    badge: d.s_badges[idx]
  };

  // DOM elementlarni yangilash
  const titleEl = document.getElementById('pd-title');
  const descEl = document.getElementById('pd-desc');
  const priceEl = document.getElementById('pd-price');
  const oldPriceEl = document.getElementById('pd-old-price');
  const imgEl = document.getElementById('pd-img');
  const ratingEl = document.getElementById('pd-rating');
  const reviewsEl = document.getElementById('pd-reviews');
  const badgeEl = document.getElementById('pd-badge');

  // Title
  titleEl.textContent = currentProduct.name;

  // Description
  descEl.textContent = currentProduct.desc;

  // Price
  priceEl.textContent = '$' + currentProduct.price.toFixed(2);

  // Old price (agar bo‘lsa)
  if (currentProduct.oldPrice) {
    oldPriceEl.textContent = '$' + currentProduct.oldPrice.toFixed(2);
    oldPriceEl.classList.remove('hidden');
  } else {
    oldPriceEl.classList.add('hidden');
  }

  // Image
  imgEl.src = currentProduct.img;

  // Rating
  ratingEl.textContent = currentProduct.rating;

  // Reviews
  reviewsEl.textContent = currentProduct.reviews + ' Reviews';

  // Badge (yorliq)
  if (currentProduct.badge && badgeEl) {
    badgeEl.textContent = currentProduct.badge;

    // className ni to‘liq qayta yozish
    badgeEl.className =
      "absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-black uppercase shadow-lg " +
      currentProduct.badgeColor;

    badgeEl.classList.remove('hidden');
  } else {
    if (badgeEl) {
      badgeEl.classList.add('hidden');
    }
  }
  wlBtn.className =
    "absolute bottom-4 left-4 w-12 h-12 rounded-full glass-premium flex items-center justify-center text-xl hover:text-red-500 hover:scale-110 transition-all border border-white/20 " +
    (isFav ? "text-red-500" : "text-white");

  // Modal ochish
  openModal(document.getElementById('product-modal'));
}

// ─── EVENT DELEGATION ────────────────────────────────────────────────────────
function initEventDelegation() {
  // Clear errors on input
  document.body.addEventListener('input', (e) => {
    const el = e.target;
    if (el.id === 'login-email' || el.id === 'login-password') {
      const errEl = document.getElementById('login-error');
      if (errEl) errEl.textContent = '';
    }
    if (el.id === 'reg-username' || el.id === 'reg-email' || el.id === 'reg-password') {
      const errEl = document.getElementById('register-error');
      if (errEl) errEl.textContent = '';
    }
    if (el.id === 'fb-email' || el.id === 'fb-password') {
      const errEl = document.getElementById('fb-error');
      if (errEl) errEl.textContent = '';
    }
  });

  document.body.addEventListener('click', (e) => {
    const el = e.target;

    // Language Switcher Dropdown
    if (el.closest('#lang-dropdown-btn')) {
      return; // Handled by hover mostly, or we could toggle a class for mobile
    }

    const langBtn = el.closest('.lang-btn');
    if (langBtn) { setLanguage(langBtn.dataset.lang); return; }

    if (el.closest('[data-action="open-login"]')) { switchAuthTab('login'); openModal(document.getElementById('login-modal')); return; }
    if (el.closest('[data-action="logout"]') || el.closest('#dd-logout-btn')) { doLogout(); return; }

    // Auth tab switching
    if (el.closest('#tab-login')) { switchAuthTab('login'); return; }
    if (el.closest('#tab-register')) { switchAuthTab('register'); return; }
    if (el.closest('#switch-to-register')) { switchAuthTab('register'); return; }
    if (el.closest('#switch-to-login')) { switchAuthTab('login'); return; }

    // Login submit
    if (el.closest('#login-submit')) { handleLogin(); return; }
    // Register submit
    if (el.closest('#register-submit')) { handleRegister(); return; }

    // Google login → open picker
    if (el.closest('#login-google')) { showGooglePicker(); return; }


    // Facebook login → open modal
    if (el.closest('#login-facebook')) { closeModal(document.getElementById('login-modal')); openModal(document.getElementById('facebook-login-modal')); return; }
    if (el.closest('#fb-login-btn')) { handleFacebookLogin(); return; }
    if (el.closest('#fb-create-btn')) { closeModal(document.getElementById('facebook-login-modal')); switchAuthTab('register'); openModal(document.getElementById('login-modal')); return; }

    // Profile avatar → toggle dropdown
    if (el.closest('#nav-profile-btn')) {
      const dd = document.getElementById('nav-profile-dropdown');
      if (dd) dd.classList.toggle('hidden');
      return;
    }
    // Close dropdown when clicking elsewhere
    if (!el.closest('#nav-profile-wrap')) {
      document.getElementById('nav-profile-dropdown')?.classList.add('hidden');
    }

    // Edit profile
    if (el.closest('#dd-edit-btn')) { openEditProfile(); return; }
    if (el.closest('#edit-profile-submit')) { handleEditProfileSave(); return; }

    // Toggle password visibility
    const toggleBtn = el.closest('.toggle-password');
    if (toggleBtn) {
      const targetInput = document.getElementById(toggleBtn.dataset.target);
      if (targetInput) {
        const type = targetInput.getAttribute('type') === 'password' ? 'text' : 'password';
        targetInput.setAttribute('type', type);
        toggleBtn.querySelector('.eye-icon').classList.toggle('hidden');
        toggleBtn.querySelector('.eye-slash-icon').classList.toggle('hidden');
      }
      return;
    }



    if (el.closest('.modal-close') || (el.classList.contains('modal-overlay') && el === e.currentTarget.closest('.modal-overlay'))) {
      const modal = el.closest('.modal-overlay');
      if (modal) closeModal(modal); return;
    }
    if (el.classList.contains('modal-overlay')) { closeModal(el); return; }

    const videoCard = el.closest('.video-card');
    if (videoCard) {
      const ytId = videoCard.dataset.youtubeId;
      if (ytId) {
        const iframe = document.getElementById('youtube-iframe');
        // Proper embed format as requested
        if (iframe) iframe.src = `https://www.youtube.com/embed/\${ytId}?autoplay=1&rel=0&modestbranding=1`;
        openModal(document.getElementById('video-modal'));
      }

      return;
    }


    const galleryItem = el.closest('.gallery-item');
    if (galleryItem) {
      const src = galleryItem.dataset.src;
      if (src) {
        const prev = document.getElementById('preview-image');
        if (prev) prev.src = src;
        openModal(document.getElementById('image-modal'));
      }
      return;
    }

    // Shop Categories
    const shopCatBtn = el.closest('.shop-cat-btn');
    if (shopCatBtn) {
      document.querySelectorAll('.shop-cat-btn').forEach(b => {
        b.classList.remove('active', 'border-pink-500', 'shadow-[0_0_15px_rgba(236,72,153,0.5)]', 'text-white');
        b.classList.add('text-slate-400', 'border-white/5');
      });
      shopCatBtn.classList.remove('text-slate-400', 'border-white/5');
      shopCatBtn.classList.add('active', 'border-pink-500', 'shadow-[0_0_15px_rgba(236,72,153,0.5)]', 'text-white');
      shopCategory = shopCatBtn.dataset.cat;
      renderShop();
      return;
    }

    // Shop Item click (open modal)
    const shopItem = el.closest('.shop-item');
    if (shopItem && !el.closest('.buy-btn') && !el.closest('.shop-fav-btn')) {
      openProductDetail(shopItem.dataset.idx);
      return;
    }

    // Shop Wishlist Button
    const shopFavBtn = el.closest('.shop-fav-btn');
    if (shopFavBtn) {
      e.stopPropagation();
      if (!user) { felinexToast(TRANSLATIONS[currentLang].login_req_like); openModal(document.getElementById('login-modal')); return; }
      toggleShopFav(shopFavBtn.dataset.id, shopFavBtn.dataset.name);
      return;
    }

    const pdWishlist = el.closest('#pd-wishlist');
    if (pdWishlist && currentProduct) {
      if (!user) { felinexToast(TRANSLATIONS[currentLang].login_req_like); openModal(document.getElementById('login-modal')); return; }
      toggleShopFav(currentProduct.id, currentProduct.name);
      const isFav = shopFavs.includes(currentProduct.id);
      pdWishlist.innerHTML = isFav ? '❤️' : '🤍';
      pdWishlist.className = `absolute bottom-4 left-4 w-12 h-12 rounded-full glass-premium flex items-center justify-center text-xl hover:text-red-500 hover:scale-110 transition-all border border-white20 ${isFav ? 'text-red-500' : 'text-white'}`;
      return;
    }

    const pdAddToCart = el.closest('#pd-add-to-cart');
    if (pdAddToCart && currentProduct) {
      if (!user) { felinexToast(TRANSLATIONS[currentLang].login_req_cart); openModal(document.getElementById('login-modal')); return; }
      addToCart(currentProduct.id, currentProduct.name, currentProduct.price, currentProduct.img);
      closeModal(document.getElementById('product-modal'));
      return;
    }

    const likeBtn = el.closest('.like-btn');
    if (likeBtn) {
      if (!user) { felinexToast(TRANSLATIONS[currentLang].login_req_like); openModal(document.getElementById('login-modal')); return; }
      const heart = likeBtn.querySelector('.heart-icon');
      const isLiked = likeBtn.dataset.liked === '1';
      likeBtn.dataset.liked = isLiked ? '0' : '1';
      if (heart) heart.textContent = isLiked ? '🤍' : '❤️';
      const wrapper = likeBtn.closest('[class*="video-wrapper"], .flex.flex-col');
      const card = wrapper?.querySelector('.video-card');
      const ytId = card?.dataset.youtubeId;
      if (ytId) toggleFavorite(ytId, null);
      return;
    }

    if (el.closest('.comment-btn')) { openModal(document.getElementById('comments-modal')); return; }

    const buyBtn = el.closest('.buy-btn');
    if (buyBtn) {
      e.stopPropagation();
      if (!user) { felinexToast(TRANSLATIONS[currentLang].login_req_cart); openModal(document.getElementById('login-modal')); return; }
      addToCart(buyBtn.dataset.id, buyBtn.dataset.name, buyBtn.dataset.price, buyBtn.dataset.img);
      return;
    }

    if (el.closest('#cart-open-btn')) { openCartPanel(); return; }
    if (el.closest('#cart-close') || el.closest('#cart-close-2') || el.closest('#cart-overlay')) { closeCartPanel(); return; }

    const qtyBtn = el.closest('.cart-qty-btn');
    if (qtyBtn) { changeQty(qtyBtn.dataset.id, parseInt(qtyBtn.dataset.delta)); return; }

    const removeBtn = el.closest('.cart-remove-btn');
    if (removeBtn) { removeFromCart(removeBtn.dataset.id); return; }

    if (el.closest('#checkout-btn')) {
      if (cart.length === 0) { felinexToast(TRANSLATIONS[currentLang].cart_empty_text); return; }
      felinexToast(TRANSLATIONS[currentLang].order_placed);
      cart = []; saveCart(); updateCartBadge(); renderCartPanel();
      return;
    }
  });

  document.getElementById('contact-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name')?.value.trim();
    const email = document.getElementById('contact-email')?.value.trim();
    const msg = document.getElementById('contact-message')?.value.trim();
    if (!name || !email || !msg) { felinexToast(TRANSLATIONS[currentLang].fill_fields); return; }
    felinexToast(TRANSLATIONS[currentLang].msg_sent);
    e.target.reset();
  });
}

// ─── INIT ─────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initLoading();
  spawnPaws();
  initScrollFade();

  // Clean/normalize database on startup
  const users = getUsers();
  // Validate active session
  if (user) {
    if (!user.googleId && !user.facebookId) {
      const found = users.find(u => u.email.toLowerCase() === user.email.toLowerCase());
      if (!found) {
        user = null;
        localStorage.removeItem('felinexUser');
      } else {
        user = {
          id: found.id,
          name: found.name,
          email: found.email,
          avatar: found.avatar,
          createdAt: found.createdAt
        };
        user.username = user.name;
        user.since = user.createdAt;
        localStorage.setItem('felinexUser', JSON.stringify(user));
      }
    }
  }

  // Set Language
  setLanguage(currentLang, false);

  initMusicPlayer();
  initQuiz();
  initGame();
  initChatbot();
  updateAuthUI();
  updateCartBadge();
  initEventDelegation();
})

// ─── AVATAR FILE INPUT HANDLERS ───────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Register avatar preview
  document.getElementById('reg-avatar-input')?.addEventListener('change', function () {
    const file = this.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (ev) {
      pendingRegisterAvatar = ev.target.result;
      const preview = document.getElementById('reg-avatar-preview');
      const placeholder = document.getElementById('reg-avatar-placeholder');
      if (preview) { preview.src = ev.target.result; preview.classList.remove('hidden'); }
      if (placeholder) placeholder.classList.add('hidden');
    };
    reader.readAsDataURL(file);
  });

  // Edit-profile avatar preview
  document.getElementById('edit-avatar-input')?.addEventListener('change', function () {
    const file = this.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (ev) {
      pendingEditAvatar = ev.target.result;
      const preview = document.getElementById('edit-avatar-preview');
      if (preview) preview.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
});


