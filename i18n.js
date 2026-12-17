// Each row contains the original Turkish text and its EN, DE, JA and RU translations.
const languageRows = [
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
