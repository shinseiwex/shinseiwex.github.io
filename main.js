/* =========================================================
           2. DAKTİLO (TYPING) ALT BAŞLIK ANİMASYONU
        ========================================================= */
        const roles = [
            "IT Destek • Bilgi İşlem • Teknik Operasyon",
            "Kullanıcı & Donanım Desteği",
            "Yazıcı Kurulumu & Arıza Tespiti"
        ];
        const typedEl = document.getElementById('typed-role');
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typedLanguage = currentLanguage;

        function typeLoop() {
            if (typedLanguage !== currentLanguage) {
                typedLanguage = currentLanguage;
                charIndex = 0;
                isDeleting = false;
            }
            const current = translate(roles[roleIndex]);
            if (!isDeleting) {
                typedEl.textContent = current.slice(0, charIndex + 1);
                charIndex++;
                if (charIndex === current.length) {
                    isDeleting = true;
                    setTimeout(typeLoop, 1800);
                    return;
                }
            } else {
                typedEl.textContent = current.slice(0, charIndex - 1);
                charIndex--;
                if (charIndex === 0) {
                    isDeleting = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                }
            }
            setTimeout(typeLoop, isDeleting ? 45 : 85);
        }
        typeLoop();

        /* =========================================================
           3. ETKİLEŞİMLİ PARÇACIK ARKA PLAN (CANVAS)
        ========================================================= */
        const canvas = document.getElementById('particle-canvas');
        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;
        const mouse = { x: -9999, y: -9999 };
        let particles = [];

        function createParticles() {
            particles = [];
            const count = Math.min(70, Math.floor((width * height) / 18000));
            for (let i = 0; i < count; i++) {
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    vx: (Math.random() - 0.5) * 0.45,
                    vy: (Math.random() - 0.5) * 0.45,
                    size: Math.random() * 2 + 0.8,
                    color: i % 2 === 0 ? 'rgba(56, 189, 248, 0.55)' : 'rgba(129, 140, 248, 0.5)'
                });
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, width, height);

            // Fare çevresinde yumuşak ışıma
            if (mouse.x > 0 && mouse.y > 0) {
                const grad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 240);
                grad.addColorStop(0, 'rgba(56, 189, 248, 0.09)');
                grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
                ctx.fillStyle = grad;
                ctx.fillRect(0, 0, width, height);
            }

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;

                // Fareye yumuşak tepki
                const dx = p.x - mouse.x;
                const dy = p.y - mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 140) {
                    p.x += (dx / dist) * 0.8;
                    p.y += (dy / dist) * 0.8;
                }

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.fill();

                // Yakın parçacıkları bağla
                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const d = Math.hypot(p.x - p2.x, p.y - p2.y);
                    if (d < 120) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = `rgba(148, 163, 184, ${0.12 * (1 - d / 120)})`;
                        ctx.lineWidth = 0.7;
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(animateParticles);
        }

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            createParticles();
        });
        window.addEventListener('mousemove', (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        });

        window.onload = function () {
            createParticles();
            animateParticles();
        };

        /* =========================================================
           4. SCROLL REVEAL
        ========================================================= */
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.12 });

        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

        /* =========================================================
           5. İNTERAKTİF TERMİNAL
        ========================================================= */
        const termOutput = document.getElementById('terminal-output');
        const termForm = document.getElementById('terminal-form');
        const termInput = document.getElementById('terminal-input');

        const commands = {
            help: `
<div class="text-sky-300 font-semibold mb-1">Kullanılabilir Komutlar:</div>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-1 text-slate-300">
  <div><span class="text-indigo-300">whoami</span>  → Ad soyad ve uzmanlık alanı</div>
  <div><span class="text-indigo-300">cv</span>      → Özgeçmiş özeti</div>
  <div><span class="text-indigo-300">skills</span>  → Teknik yetkinlikler, dil ve ilgi alanları</div>
  <div><span class="text-indigo-300">contact</span> → CV iletişim bilgileri</div>
  <div><span class="text-indigo-300">clear</span>   → Terminali temizle</div>
</div>`,
            whoami: `
<div class="space-y-0.5 text-slate-200">
  <div><span class="text-sky-400 font-semibold">Ad Soyad:</span> Recep Koç</div>
  <div><span class="text-indigo-300">Rol:</span> IT Destek • Bilgi İşlem • Teknik Operasyon</div>
</div>`,
            cv: `
<div class="space-y-1 text-slate-200">
  <div class="text-sky-400 font-semibold">Recep Koç — IT Destek • Bilgi İşlem • Teknik Operasyon</div>
  <div><span class="text-indigo-300">Eğitim:</span> Ahmet Erkul Mesleki ve Teknik Anadolu Lisesi — Yazılım Geliştirme</div>
  <div><span class="text-indigo-300">İş Deneyimi:</span> Gaziantep Kolej Vakfı Özel Okulları (Bilgi İşlem Departmanı) • Gaziantep Teknopark (ACZ İnovasyon Ar-Ge)</div>
  <div><span class="text-indigo-300">Referans:</span> IT Destek Uzmanı / Ahmet BASYAN (+90 539 246 05 07)</div>
</div>`,
            skills: `
<div class="space-y-1 text-slate-200">
  <div><span class="text-sky-400">• Teknik Yetkinlikler:</span> Kullanıcı desteği, Donanım desteği, Yazıcı kurulumu, Arıza tespiti</div>
  <div><span class="text-indigo-300">• Yabancı Dil:</span> İngilizce (A2)</div>
  <div><span class="text-emerald-400">• İlgi Alanları:</span> Teknoloji, Bilgisayar donanımı, Spor, Müzik, Bilgisayar oyunları</div>
</div>`,
            contact: `
<div class="space-y-0.5 text-slate-200">
  <div><span class="text-sky-400">Ad Soyad:</span> Recep Koç</div>
  <div><span class="text-indigo-300">Telefon:</span> 0533 667 92 27</div>
  <div><span class="text-indigo-300">E-posta:</span> rkoc1613@gmail.com</div>
</div>`
        };

        function runCommand(rawCmd) {
            const cmd = rawCmd.trim().toLowerCase();
            if (!cmd) return;

            if (cmd === 'clear') {
                termOutput.innerHTML = '';
                return;
            }

            const cmdLine = document.createElement('div');
            cmdLine.dataset.commandInput = '';
            cmdLine.innerHTML = `<span class="text-emerald-400">recep@cv:~$</span> <span class="text-white">${cmd.replace(/</g, '&lt;')}</span>`;
            termOutput.appendChild(cmdLine);

            const resLine = document.createElement('div');
            resLine.className = 'pl-2 border-l-2 border-slate-700/70';
            if (commands[cmd]) {
                resLine.innerHTML = commands[cmd];
            } else {
                resLine.innerHTML = `<span class="text-rose-400">Komut bulunamadı:</span> <span class="text-slate-300">${cmd.replace(/</g, '&lt;')}</span> — yardım için <span class="text-sky-400">help</span> yazın.`;
            }
            localizeElement(resLine);
            termOutput.appendChild(resLine);
            termOutput.scrollTop = termOutput.scrollHeight;
        }

        termForm.addEventListener('submit', (e) => {
            e.preventDefault();
            runCommand(termInput.value);
            termInput.value = '';
        });

        document.querySelectorAll('.cmd-chip').forEach(btn => {
            btn.addEventListener('click', () => {
                runCommand(btn.getAttribute('data-cmd'));
                termInput.focus();
            });
        });

        /* =========================================================
           6. KOPYALA + TOAST BİLDİRİMİ & YAZDIR / PDF
        ========================================================= */
        const toast = document.getElementById('toast');
        let toastTimer = null;

        function showToast(message) {
            const label = toast.querySelector('span');
            if (label && message) {
                originalTexts.set(label.firstChild, message);
                label.firstChild.textContent = translate(message);
            }
            toast.classList.remove('opacity-0', 'translate-y-4', 'pointer-events-none');
            clearTimeout(toastTimer);
            toastTimer = setTimeout(() => {
                toast.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none');
            }, 2200);
        }

        function copyToClipboard(text, message) {
            if (!text) return;
            const tempInput = document.createElement('textarea');
            tempInput.setAttribute('aria-label', translate('Kopyala'));
            tempInput.value = text;
            document.body.appendChild(tempInput);
            tempInput.select();
            try {
                document.execCommand('copy');
                showToast(message || 'Kopyalandı!');
            } catch (err) {
                showToast('Kopyalanamadı');
            }
            document.body.removeChild(tempInput);
        }

        document.querySelectorAll('.copy-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                copyToClipboard(btn.getAttribute('data-copy'), 'Kopyalandı!');
            });
        });

        const printCvBtn = document.getElementById('print-cv-btn');
        if (printCvBtn) {
            printCvBtn.addEventListener('click', () => {
                window.print();
            });
        }
