// Each row contains the original Turkish text and its EN, DE, JA and RU translations.
const languageRows = [
    ['Ana içeriğe geç', 'Skip to content', 'Zum Inhalt springen', '本文へスキップ', 'Перейти к содержимому'],
    ['Terminal komutu', 'Terminal command', 'Terminalbefehl', 'ターミナルコマンド', 'Команда терминала'],
    ['Hakkımda', 'About', 'Über mich', '自己紹介', 'Обо мне'],
    ['Ben Recep Koç. Gaziantep’te IT destek, bilgi işlem ve teknik operasyon alanlarına odaklanıyorum.', 'I am Recep Koç. I focus on IT support, IT services and technical operations in Gaziantep.', 'Ich bin Recep Koç. Mein Schwerpunkt liegt auf IT-Support, IT-Services und technischem Betrieb in Gaziantep.', 'Recep Koçです。ガズィアンテプでITサポート、情報システム、技術運用に取り組んでいます。', 'Я Реджеп Коч. Мои направления — ИТ-поддержка, ИТ-службы и техническая эксплуатация в Газиантепе.'],
    ['Özgeçmişimde 4 teknik yetkinlik ve 2 iş deneyimi kaydı yer alıyor.', 'My resume lists 4 technical skills and 2 work experience entries.', 'Mein Lebenslauf enthält 4 technische Kenntnisse und 2 Einträge zur Berufserfahrung.', '履歴書には4つの技術スキルと2件の職務経験を掲載しています。', 'В моём резюме указаны 4 технических навыка и 2 записи об опыте работы.'],
    ['4 teknik yetkinlik: kullanıcı desteği, donanım desteği, yazıcı kurulumu ve arıza tespiti. İngilizce seviyem A2.', 'My 4 technical skills are user support, hardware support, printer setup and troubleshooting. My English level is A2.', 'Meine 4 technischen Kenntnisse sind Anwendersupport, Hardware-Support, Druckereinrichtung und Fehlerdiagnose. Mein Englischniveau ist A2.', '4つの技術スキルは、ユーザーサポート、ハードウェアサポート、プリンター設定、障害診断です。英語はA2レベルです。', 'Мои 4 технических навыка: поддержка пользователей, поддержка оборудования, настройка принтеров и диагностика неисправностей. Мой уровень английского — A2.'],
    ['2 iş deneyimi kaydı: Gaziantep Kolej Vakfı Özel Okulları ve Gaziantep Teknopark — ACZ İnovasyon Ar-Ge.', 'My 2 work experience entries are Gaziantep Kolej Vakfı Özel Okulları and Gaziantep Teknopark — ACZ İnovasyon Ar-Ge.', 'Meine 2 Einträge zur Berufserfahrung sind Gaziantep Kolej Vakfı Özel Okulları und Gaziantep Teknopark — ACZ İnovasyon Ar-Ge.', '2件の職務経験はGaziantep Kolej Vakfı Özel OkullarıとGaziantep Teknopark — ACZ İnovasyon Ar-Geです。', 'Мои 2 записи об опыте работы: Gaziantep Kolej Vakfı Özel Okulları и Gaziantep Teknopark — ACZ İnovasyon Ar-Ge.'],
    ['Terminalde 6 komut var. help komut listesini, whoami adımı ve rolümü, cv özgeçmiş özetini gösterir. skills yetkinliklerimi, contact iletişim bilgilerimi gösterir. clear ekranı temizler. Bu konsol yalnızca bu sayfadaki özgeçmiş bilgilerini gösterir.', 'The terminal has 6 commands. Use help to see the list. Use whoami for my name and role, or cv for a resume summary. Use skills for my skills and contact for contact details. Use clear to clear the screen. This console only shows the resume information on this page.', 'Das Terminal hat 6 Befehle. help zeigt die Liste, whoami meinen Namen und meine Tätigkeit, cv eine Zusammenfassung des Lebenslaufs. skills zeigt meine Kenntnisse, contact die Kontaktdaten. clear leert den Bildschirm. Die Konsole zeigt nur die Lebenslaufdaten dieser Seite.', 'ターミナルには6つのコマンドがあります。helpは一覧、whoamiは氏名と職種、cvは履歴書の概要を表示します。skillsはスキル、contactは連絡先を表示します。clearは画面を消去します。このコンソールは、このページの履歴書情報のみを表示します。', 'В терминале 6 команд. help показывает список, whoami — имя и роль, cv — краткое резюме. skills показывает навыки, contact — контакты. clear очищает экран. Консоль показывает только сведения из резюме на этой странице.'],
    ['3 iletişim alanı: ad soyad, telefon ve e-posta. Kopyala düğmeleri ilgili bilgiyi panoya kopyalar. Telefon bağlantısı arama uygulamasını, e-posta bağlantısı posta uygulamasını açar.', 'There are 3 contact fields: full name, phone and email. Each Copy button copies that field to the clipboard. The phone link opens your calling app. The email link opens your mail app.', 'Es gibt 3 Kontaktfelder: Name, Telefon und E-Mail. Die Kopieren-Tasten kopieren das jeweilige Feld in die Zwischenablage. Der Telefonlink öffnet die Telefon-App, der E-Mail-Link das Mailprogramm.', '連絡先は氏名、電話番号、メールの3項目です。コピーボタンで各項目をクリップボードにコピーできます。電話のリンクは通話アプリ、メールのリンクはメールアプリを開きます。', 'Указаны 3 контактных поля: полное имя, телефон и электронная почта. Кнопки копирования копируют соответствующие данные в буфер обмена. Ссылка на телефон открывает приложение для звонков, а ссылка на почту — почтовое приложение.'],
    ['Bu site 5 arayüz dili sunar. Özgeçmişimde belirtilen yabancı dil İngilizce, seviyem A2.', 'This site offers 5 interface languages. The foreign language listed in my resume is English, at A2 level.', 'Diese Website bietet 5 Oberflächensprachen. Die Fremdsprache in meinem Lebenslauf ist Englisch auf Niveau A2.', 'このサイトは5つの表示言語に対応しています。履歴書に記載した外国語は英語で、レベルはA2です。', 'На сайте доступны 5 языков интерфейса. Иностранный язык в моём резюме — английский, уровень A2.'],
    ['Ana Sayfa', 'Home', 'Startseite', 'ホーム', 'Главная'],
    ['Özgeçmişi İncele', 'View Resume', 'Lebenslauf ansehen', '履歴書を見る', 'Посмотреть резюме'],
    ['Özgeçmiş', 'Resume', 'Lebenslauf', '履歴書', 'Резюме'],
    ['İletişim Bilgileri', 'Contact Information', 'Kontaktdaten', '連絡先情報', 'Контактная информация'],
    ['İletişim', 'Contact', 'Kontakt', 'お問い合わせ', 'Контакты'],
    ['Terminal', 'Terminal', 'Terminal', 'ターミナル', 'Терминал'],
    ['Gaziantep, Türkiye', 'Gaziantep, Türkiye', 'Gaziantep, Türkei', 'トルコ・ガズィアンテプ', 'Газиантеп, Турция'],
    ['Portfolyo', 'Portfolio', 'Portfolio', 'ポートフォリオ', 'Портфолио'],
    ['IT Destek • Bilgi İşlem • Teknik Operasyon', 'IT Support • IT Services • Technical Operations', 'IT-Support • IT-Services • Technischer Betrieb', 'ITサポート • 情報システム • 技術運用', 'ИТ-поддержка • ИТ-службы • Техническая эксплуатация'],
    ['IT Destek, Bilgi İşlem & Teknik Operasyon', 'IT Support, IT Services & Technical Operations', 'IT-Support, IT-Services & Technischer Betrieb', 'ITサポート・情報システム・技術運用', 'ИТ-поддержка, ИТ-службы и техническая эксплуатация'],
    ['Kullanıcı & Donanım Desteği', 'User & Hardware Support', 'Anwender- & Hardware-Support', 'ユーザー・ハードウェアサポート', 'Поддержка пользователей и оборудования'],
    ['Yazıcı Kurulumu & Arıza Tespiti', 'Printer Setup & Troubleshooting', 'Druckereinrichtung & Fehlerdiagnose', 'プリンター設定・障害診断', 'Настройка принтеров и диагностика неисправностей'],
    ['Son kullanıcı desteği, bilgisayar donanımı, yazıcı kurulumu ve teknik bakım süreçlerinde deneyim sahibiyim.', 'I have experience in end-user support, computer hardware, printer setup and technical maintenance.', 'Ich habe Erfahrung im Endanwendersupport, mit Computerhardware, der Druckereinrichtung und der technischen Wartung.', 'エンドユーザーサポート、コンピューターハードウェア、プリンター設定、技術保守の経験があります。', 'У меня есть опыт поддержки конечных пользователей, работы с компьютерным оборудованием, настройки принтеров и технического обслуживания.'],
    ['Teknik sorunları dikkatle analiz eden, çözüm odaklı ve sistemlerin kesintisiz çalışmasına katkı sunan bir yaklaşımı benimsiyorum.', 'I take a solution-oriented approach, carefully analyzing technical issues and helping keep systems running smoothly.', 'Ich arbeite lösungsorientiert, analysiere technische Probleme sorgfältig und trage zum unterbrechungsfreien Systembetrieb bei.', '技術的な問題を丁寧に分析し、解決を重視してシステムの安定稼働に貢献しています。', 'Я внимательно анализирую технические проблемы, ориентируюсь на их решение и помогаю обеспечивать бесперебойную работу систем.'],
    ['Teknik sorunları dikkatle analiz eden, çözüm odaklı ve iletişimi güçlü bir çalışma yaklaşımına sahibim.', 'My approach combines careful analysis of technical issues, a focus on solutions and strong communication.', 'Meine Arbeitsweise verbindet sorgfältige Fehleranalyse, Lösungsorientierung und klare Kommunikation.', '技術的な問題の丁寧な分析、解決志向、円滑なコミュニケーションを大切にしています。', 'В работе я сочетаю внимательный анализ технических проблем, нацеленность на решение и эффективное общение.'],
    ['Hızla öğrenerek sistemlerin kesintisiz çalışmasına katkı sunmayı ve kullanıcı memnuniyetini artırmayı hedefliyorum.', 'I aim to learn quickly, help maintain uninterrupted system operation and improve user satisfaction.', 'Ich möchte durch schnelles Lernen zum zuverlässigen Systembetrieb beitragen und die Anwenderzufriedenheit steigern.', '素早く学び、システムの安定稼働とユーザー満足度の向上に貢献することを目指しています。', 'Я стремлюсь быстро учиться, поддерживать бесперебойную работу систем и повышать удовлетворённость пользователей.'],
    ['Yazdır / PDF Kaydet', 'Print / Save as PDF', 'Drucken / Als PDF speichern', '印刷 / PDF保存', 'Печать / Сохранить PDF'],
    ['Teknik Yetkinlikler', 'Technical Skills', 'Technische Kenntnisse', '技術スキル', 'Технические навыки'],
    ['Kullanıcı desteği', 'User support', 'Anwendersupport', 'ユーザーサポート', 'Поддержка пользователей'],
    ['Donanım desteği', 'Hardware support', 'Hardware-Support', 'ハードウェアサポート', 'Поддержка оборудования'],
    ['Yazıcı kurulumu', 'Printer setup', 'Druckereinrichtung', 'プリンター設定', 'Настройка принтеров'],
    ['Arıza tespiti', 'Troubleshooting', 'Fehlerdiagnose', '障害診断', 'Диагностика неисправностей'],
    ['Yabancı Dil', 'Foreign Language', 'Fremdsprache', '外国語', 'Иностранный язык'],
    ['İngilizce', 'English', 'Englisch', '英語', 'Английский'],
    ['İlgi Alanları', 'Interests', 'Interessen', '趣味・関心', 'Интересы'],
    ['Teknoloji', 'Technology', 'Technologie', 'テクノロジー', 'Технологии'],
    ['Bilgisayar donanımı', 'Computer hardware', 'Computerhardware', 'コンピューターハードウェア', 'Компьютерное оборудование'],
    ['Spor', 'Sports', 'Sport', 'スポーツ', 'Спорт'],
    ['Müzik', 'Music', 'Musik', '音楽', 'Музыка'],
    ['Bilgisayar oyunları', 'Computer games', 'Computerspiele', 'コンピューターゲーム', 'Компьютерные игры'],
    ['Profil', 'Profile', 'Profil', 'プロフィール', 'О себе'],
    ['İş Deneyimi', 'Work Experience', 'Berufserfahrung', '職務経験', 'Опыт работы'],
    ['Bilgi İşlem Departmanı', 'IT Department', 'IT-Abteilung', '情報システム部門', 'ИТ-отдел'],
    ['Teknik destek, bilgisayar donanımı, yazıcı kurulumu ve bakım çalışmalarına destek.', 'Assisted with technical support, computer hardware, printer setup and maintenance.', 'Unterstützung bei technischem Support, Computerhardware, Druckereinrichtung und Wartung.', 'テクニカルサポート、コンピューターハードウェア、プリンター設定、保守業務を支援。', 'Помощь в технической поддержке, работе с компьютерным оборудованием, настройке принтеров и обслуживании.'],
    ['Referans', 'Reference', 'Referenz', '推薦者', 'Рекомендация'],
    ['IT Destek Uzmanı', 'IT Support Specialist', 'IT-Support-Spezialist', 'ITサポート担当者', 'Специалист ИТ-поддержки'],
    ['Ar-Ge & Teknoloji', 'R&D & Technology', 'Forschung & Entwicklung und Technologie', '研究開発・テクノロジー', 'Исследования и технологии'],
    ['Ar-Ge ve teknoloji odaklı çalışma ortamında görev deneyimi.', 'Work experience in an R&D and technology-focused environment.', 'Berufserfahrung in einem auf Forschung, Entwicklung und Technologie ausgerichteten Umfeld.', '研究開発とテクノロジーを中心とした職場での業務経験。', 'Опыт работы в среде, ориентированной на исследования, разработки и технологии.'],
    ['Eğitim', 'Education', 'Ausbildung', '学歴', 'Образование'],
    ['Yazılım Geliştirme', 'Software Development', 'Softwareentwicklung', 'ソフトウェア開発', 'Разработка программного обеспечения'],
    ['Mesleki & Teknik Lise', 'Vocational & Technical High School', 'Berufliches und technisches Gymnasium', '職業技術高校', 'Профессионально-технический лицей'],
    ['Konsol', 'Console', 'Konsole', 'コンソール', 'Консоль'],
    ["Komutları yazıp Enter'a bas veya hızlı tuşlara tıkla.", 'Type a command and press Enter, or click a shortcut.', 'Befehl eingeben und Enter drücken oder eine Schnelltaste anklicken.', 'コマンドを入力してEnterキーを押すか、ショートカットをクリックしてください。', 'Введите команду и нажмите Enter или выберите быструю команду.'],
    ['Özgeçmiş & Teknik Bilgi Konsolu', 'Resume & Technical Information Console', 'Konsole für Lebenslauf und technische Informationen', '履歴書・技術情報コンソール', 'Консоль резюме и технической информации'],
    ['Kullanılabilir komutları görmek için', 'To see available commands, type', 'Verfügbare Befehle anzeigen mit', '利用可能なコマンドを表示するには、次を入力：', 'Для просмотра доступных команд введите'],
    ['yazın.', '', '', '', ''],
    ['İş görüşmeleri ve iletişim için özgeçmişimde yer alan bilgiler aşağıdadır.', 'My resume contact details for interviews and inquiries are listed below.', 'Meine Kontaktdaten für Vorstellungsgespräche und Anfragen finden Sie unten.', '面接やお問い合わせのための連絡先は以下のとおりです。', 'Ниже указаны мои контактные данные для собеседований и обращений.'],
    ['Ad Soyad', 'Full Name', 'Vollständiger Name', '氏名', 'Полное имя'],
    ['Kopyala', 'Copy', 'Kopieren', 'コピー', 'Копировать'],
    ['Telefon', 'Phone', 'Telefon', '電話番号', 'Телефон'],
    ['E-posta', 'Email', 'E-Mail', 'メール', 'Электронная почта'],
    ['Kopyalandı!', 'Copied!', 'Kopiert!', 'コピーしました！', 'Скопировано!'],
    ['Kopyalanamadı', 'Copy failed', 'Kopieren fehlgeschlagen', 'コピーできませんでした', 'Не удалось скопировать'],
    ['Menüyü aç', 'Open menu', 'Menü öffnen', 'メニューを開く', 'Открыть меню'],
    ['komut yazın (ör: whoami, cv, contact)...', 'type a command (e.g. whoami, cv, contact)...', 'Befehl eingeben (z. B. whoami, cv, contact)...', 'コマンドを入力（例：whoami, cv, contact）...', 'введите команду (например: whoami, cv, contact)...'],
    ['Kullanılabilir Komutlar', 'Available Commands', 'Verfügbare Befehle', '利用可能なコマンド', 'Доступные команды'],
    ['Ad soyad ve uzmanlık alanı', 'Full name and area of expertise', 'Name und Fachgebiet', '氏名・専門分野', 'Полное имя и специализация'],
    ['Özgeçmiş özeti', 'Resume summary', 'Kurzlebenslauf', '履歴書の概要', 'Краткое резюме'],
    ['Teknik yetkinlikler, dil ve ilgi alanları', 'Technical skills, language and interests', 'Technische Kenntnisse, Sprache und Interessen', '技術スキル・外国語・趣味', 'Технические навыки, язык и интересы'],
    ['CV iletişim bilgileri', 'Resume contact details', 'Kontaktdaten im Lebenslauf', '履歴書の連絡先', 'Контактные данные из резюме'],
    ['Terminali temizle', 'Clear terminal', 'Terminal leeren', 'ターミナルをクリア', 'Очистить терминал'],
    ['Rol', 'Role', 'Tätigkeit', '職種', 'Роль'],
    ['Komut bulunamadı', 'Command not found', 'Befehl nicht gefunden', 'コマンドが見つかりません', 'Команда не найдена'],
    ['— yardım için', '— for help, type', '— Hilfe mit', '— ヘルプを表示：', '— для справки введите']
];

let currentLanguage = 'en';
const languageCodes = ['tr', 'en', 'de', 'ja', 'ru'];
const originalTexts = new WeakMap();
const originalAttributes = new WeakMap();
const sortedRows = [...languageRows].sort((a, b) => b[0].length - a[0].length);
const translationPattern = new RegExp(sortedRows.map(row => row[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'g');
const translations = new Map(languageRows.map(row => [row[0], row]));

function translate(text) {
    if (currentLanguage === 'tr') return text;
    return text.replace(translationPattern, match => translations.get(match)[languageCodes.indexOf(currentLanguage)]);
}

function localizeElement(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
        if (node.parentElement.closest('script, style, .language-picker, #typed-role, [data-command-input]')) continue;
        if (!originalTexts.has(node)) originalTexts.set(node, node.textContent);
        const original = originalTexts.get(node);
        const normalized = original.replace(/\s+/g, ' ').trim();
        if (normalized) node.textContent = original.replace(/\S[\s\S]*\S|\S/, translate(normalized));
    }
    root.querySelectorAll('[placeholder], [aria-label]').forEach(element => {
        if (!originalAttributes.has(element)) {
            originalAttributes.set(element, ['placeholder', 'aria-label'].filter(name => element.hasAttribute(name)).map(name => [name, element.getAttribute(name)]));
        }
        originalAttributes.get(element).forEach(([name, value]) => element.setAttribute(name, translate(value)));
    });
}

function setLanguage(language) {
    currentLanguage = languageCodes.includes(language) ? language : 'en';
    document.documentElement.lang = currentLanguage;
    localizeElement(document.documentElement);
    document.querySelectorAll('[data-language]').forEach(button => {
        button.setAttribute('aria-pressed', String(button.dataset.language === currentLanguage));
    });
}

document.querySelectorAll('[data-language]').forEach(button => {
    button.addEventListener('click', () => setLanguage(button.dataset.language));
});
setLanguage('en');

/* =========================================================
           1. MOBİL MENÜ
        ========================================================= */
        const mobileBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        mobileBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
        });
