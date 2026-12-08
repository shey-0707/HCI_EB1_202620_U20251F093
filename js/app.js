        const appState = { currentMode: 1, origin: 'Estación Miraflores Central', destination: 'Centro Empresarial San Isidro', etaMins: 14, arrivalTime: '12:39 PM', distance: '3.8 km', service: 'Metro Express + Scooter Eléctrico', price: 'S/ 6.50', savings: 11, paymentMethod: 'Wallet / Apple Pay', isConfirmed: false, m2Filters: { noStairs: true, rampVehicles: true } };
        document.addEventListener('DOMContentLoaded', () => lucide.createIcons());
        function showToast(t, m) {
            const toast = document.getElementById('live-toast');
            document.getElementById('live-toast-title').textContent = t;
            document.getElementById('live-toast-msg').textContent = m;
            toast.classList.remove('opacity-0', '-translate-y-4');
            toast.classList.add('opacity-100', 'translate-y-0');
            setTimeout(() => { toast.classList.add('opacity-0', '-translate-y-4'); }, 3000);
        }
        function switchMode(m) {
            appState.currentMode = m;
            [1,2,3].forEach(i => {
                document.getElementById(`mode-${i}-container`).classList.toggle('hidden', i !== m);
                const nav = document.getElementById(`bottom-nav-mode-${i}`);
                nav.classList.toggle('hidden', i !== m);
                nav.classList.toggle('grid', i === m);
            });
            const modeOn = ['bg-gradient-to-r','from-emerald-500','to-teal-500','text-white','shadow-md','font-bold'];
            const modeOff = ['text-indigo-100','hover:text-white','hover:bg-white/10','font-medium'];
            [1,2,3].forEach(i => markActive(document.getElementById(`mode-btn-${i}`), i === m, modeOn, modeOff));
            const subtitles = {1: 'Modo 1: Ciudadanos con Prisa', 2: 'Modo 2: Movilidad Reducida', 3: 'Modo 3: Adultos Mayores'};
            document.getElementById('header-segment-subtitle').textContent = subtitles[m];
            lucide.createIcons();
        }
        function markActive(el, active, on, off) {
            if (!el) return;
            el.classList.remove(...on, ...off);
            el.classList.add(...(active ? on : off));
        }
        function highlightNav(selector, prefix, t, on, off) {
            document.querySelectorAll(selector).forEach(b => markActive(b, b.id === prefix + t, on, off));
        }
        function switchTab(t) {
            document.querySelectorAll('.tab-view').forEach(e => e.classList.add('hidden'));
            document.getElementById(`tab-${t}`).classList.remove('hidden');
            highlightNav('.nav-tab', 'nav-', t, ['text-indigo-600','bg-indigo-50/90','font-bold'], ['text-slate-500','font-medium']);
            lucide.createIcons();
        }
        function switchM2Tab(t) {
            document.querySelectorAll('.m2-tab-view').forEach(e => e.classList.add('hidden'));
            document.getElementById(`m2-tab-${t}`).classList.remove('hidden');
            highlightNav('.m2-nav-tab', 'm2-nav-', t, ['text-sky-900','bg-sky-100','font-extrabold'], ['text-slate-600','font-bold']);
            lucide.createIcons();
        }
        function switchM3Tab(t) {
            document.querySelectorAll('.m3-tab-view').forEach(e => e.classList.add('hidden'));
            document.getElementById(`m3-tab-${t}`).classList.remove('hidden');
            highlightNav('.m3-nav-tab', 'm3-nav-', t, ['text-emerald-950','bg-emerald-100','font-extrabold'], ['text-slate-700','font-bold']);
            lucide.createIcons();
        }
        function startInstantBooking() { switchTab('reserva'); }
        function processInstantPayment() {
            document.getElementById('booking-checkout-card').classList.add('hidden');
            document.getElementById('booking-confirmed-card').classList.remove('hidden');
            showToast('¡Reserva Confirmada!', 'Pase digital generado al instante');
        }
        function undoBookingConfirmation() {
            document.getElementById('booking-confirmed-card').classList.add('hidden');
            document.getElementById('booking-checkout-card').classList.remove('hidden');
            document.getElementById('m1-undone-history-box').classList.remove('hidden');
            showToast('Reserva Deshecha', 'Reembolso acreditado al instante');
        }
        function restoreLastBooking() { processInstantPayment(); }
        function triggerSimulatedAlert() { showToast('Alerta en Vivo', 'Ruta recalculada evitando congestión'); }
        function toggleAlertDetails() { document.getElementById('alert-details-panel').classList.toggle('hidden'); }
        function swapLocations() {
            const o = document.getElementById('origin-input'), d = document.getElementById('destination-input');
            [o.value, d.value] = [d.value, o.value];
        }
        function recalculateRoute() {}
        function applyMode1FilterExample(type) { showToast('Filtro aplicado', `Ejemplo cargado: ${type}`); }
        function selectRouteAndGo() { startInstantBooking(); }
        function toggleVoiceControl() { showToast('Control por voz', 'Escuchando comando...'); }
        function toggleM2Filter() { showToast('Filtro accesible', 'Ruta sin escaleras actualizada'); }
        function openGlossaryModal() { document.getElementById('m3-glossary-modal').classList.remove('hidden'); }
        function closeGlossaryModal() { document.getElementById('m3-glossary-modal').classList.add('hidden'); }
        function quickShareLocationSenior() { showToast('Ubicación enviada', 'Su familia recibió su ubicación'); }
        function readMode3ScreenAloud() { showToast('Lectura en voz alta', 'Explicando opciones paso a paso'); }
        function callSeniorHumanOperator() { showToast('Llamando', 'Conectando con un orientador humano'); }
        let fontScale = 100, m3Step = 1;
        function aiDecision(id, msg) { document.getElementById(id).classList.add('opacity-50'); showToast('Decisión registrada', msg); }
        function fontStep(d) { fontScale = Math.min(130, Math.max(90, fontScale + d * 10)); document.documentElement.style.fontSize = fontScale + '%'; try { localStorage.setItem('cem-font', fontScale); } catch (e) {} }
        function toggleContrast() { const on = document.body.classList.toggle('high-contrast'); try { localStorage.setItem('cem-contrast', on ? '1' : '0'); } catch (e) {} }
        function startInstantBooking() { switchTab('reserva'); }
        function processInstantPayment() {
            const btn = event.currentTarget; btn.disabled = true; btn.classList.add('opacity-60'); btn.querySelector('span').textContent = 'Procesando...';
            setTimeout(() => {
                document.getElementById('booking-checkout-card').classList.add('hidden');
                document.getElementById('booking-confirmed-card').classList.remove('hidden');
                document.getElementById('m1-undone-history-box').classList.add('hidden');
                btn.disabled = false; btn.classList.remove('opacity-60'); btn.querySelector('span').textContent = 'PAGAR Y CONFIRMAR AL INSTANTE';
                showToast('Reserva confirmada', 'Saldo actualizado: S/ 12.50');
            }, 1200);
        }
        function undoBookingConfirmation() {
            document.getElementById('booking-confirmed-card').classList.add('hidden');
            document.getElementById('booking-checkout-card').classList.remove('hidden');
            document.getElementById('m1-undone-history-box').classList.remove('hidden');
            showToast('Reserva deshecha', 'Reembolso acreditado');
        }
        function restoreLastBooking() { document.getElementById('m1-undone-history-box').classList.add('hidden'); document.getElementById('booking-checkout-card').classList.add('hidden'); document.getElementById('booking-confirmed-card').classList.remove('hidden'); }
        function toggleM2Filter(k, b) { b.classList.toggle('bg-sky-50'); b.classList.toggle('opacity-50'); showToast('Filtro accesible', b.textContent.replace('✓', '').trim() + (b.classList.contains('opacity-50') ? ' desactivado' : ' activo')); }
        function toggleVoiceControl() {
            const t = document.getElementById('voice-transcript-text'); t.textContent = 'Escuchando...';
            setTimeout(() => { t.innerHTML = 'Entendí: <b>"Ruta sin escaleras a Av. Sur"</b> · ¿Correcto? Si no, toca HABLAR otra vez o usa los botones.'; }, 1500);
        }
        function openReport() { document.getElementById('m2-report-box').classList.toggle('hidden'); }
        function sendReport(type) { document.getElementById('m2-report-box').classList.add('hidden'); if (navigator.vibrate) navigator.vibrate(200); showToast('Reporte enviado', type); renderIncidents(type); }
        function shareLive() { showToast('Enlace en vivo copiado', 'Se actualiza si hay desvíos o cortes'); }
        function renderLists() {
            const el = [['Ascensor Est. Central', 'Operativo', 'emerald'], ['Esc. mecánica Av. Sur', 'Fuera de servicio · usa rampa norte (+3 min)', 'rose'], ['Ascensor Est. Arequipa', 'Operativo', 'emerald']];
            document.getElementById('m2-elevators-list').innerHTML = el.map(([n, st, c]) => `<div class="bg-white rounded-2xl p-4 border-2 border-${c}-300"><b class="text-sm">${n}</b><p class="text-xs font-bold text-${c}-700">${c === 'rose' ? '✕' : '✓'} ${st}</p></div>`).join('');
            renderIncidents();
            const g = [['Transbordo', 'Cambiar de bus a tren. Ej.: bajas del bus y subes al metro.'], ['Tarifa integrada', 'Pagas una sola vez por todo el viaje.'], ['Paradero', 'Lugar donde se detiene el bus. Ej.: la esquina de tu casa.']];
            document.getElementById('m3-glossary-list').innerHTML = g.map(([w, d]) => `<div class="bg-white rounded-2xl p-3 border"><b>${w}</b><p class="text-sm">${d}</p></div>`).join('');
            document.getElementById('m3-saved-routes-list').innerHTML = '<div class="bg-white rounded-3xl p-4 border-2"><b>Casa → Hospital Rebagliati</b><p class="text-sm">Ruta B · Bus + rampa · S/ 1.50</p></div>';
        }
        let incidents = ['Rampa bloqueada en Av. Sur (hace 10 min)'];
        function renderIncidents(n) { if (n) incidents.unshift(n + ' (ahora)'); document.getElementById('m2-incidents-feed').innerHTML = incidents.map(i => `<div class="bg-white rounded-2xl p-3 border text-sm font-semibold">⚠ ${i}</div>`).join(''); }
        function setLoc(b) { document.querySelectorAll('#m3-loc button').forEach(x => x.classList.remove('bg-sky-800', 'text-white', 'border-sky-800')); b.classList.add('bg-sky-800', 'text-white', 'border-sky-800'); showToast('Privacidad', 'Ubicación: ' + b.textContent); }
        function m3Continue() {
            const o = document.getElementById('m3-origin'), d = document.getElementById('m3-dest'), err = document.getElementById('m3-error');
            if (!o.value.trim() || !d.value.trim()) { err.classList.remove('hidden'); return; }
            err.classList.add('hidden'); m3Step = Math.min(3, m3Step + 1);
            const labels = { 2: 'Paso 2 de 3: Elige tu ruta', 3: 'Paso 3 de 3: Confirma tu viaje' };
            document.getElementById('m3-step-label').textContent = labels[m3Step];
            document.getElementById('m3-progress').style.width = (m3Step * 33.4) + '%';
            showToast('Datos guardados', labels[m3Step]);
        }
        function readMode3ScreenAloud() {
            if (!('speechSynthesis' in window)) return showToast('Lectura en voz alta', 'No disponible en este navegador');
            const u = new SpeechSynthesisUtterance(document.getElementById('mode-3-container').innerText.slice(0, 600)); u.lang = 'es-PE'; speechSynthesis.cancel(); speechSynthesis.speak(u);
        }
        function goMode(m) { location.href = ['index.html', 'accesibilidad.html', 'planificador.html'][m - 1]; }
        document.addEventListener('DOMContentLoaded', () => {
            renderLists();
            try { const f = +localStorage.getItem('cem-font'); if (f) { fontScale = f; document.documentElement.style.fontSize = f + '%'; } if (localStorage.getItem('cem-contrast') === '1') document.body.classList.add('high-contrast'); } catch (e) {}
            switchMode(+(document.body.dataset.mode || 1));
        });
