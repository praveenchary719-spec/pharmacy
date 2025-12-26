
            function navigateSection(id) {
            const el = document.getElementById(id);
            if (!el) return;
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            // close mobile menu if open
            document.getElementById('navlist').classList.remove('active');
        }
        function menuClick() {
            document.getElementById('navlist').classList.toggle('active');
        }

        // Simple client-side handlers (placeholders for real backend)
        document.getElementById('bookForm').addEventListener('submit', function (e) {
            e.preventDefault();
            const fd = new FormData(this);
            alert('Appointment booked for ' + fd.get('patientName') + ' with ' + fd.get('doctor') + ' on ' + fd.get('date') + ' at ' + fd.get('time') + '. (This is a demo.)');
            this.reset();
            navigateSection('home');
        });

        document.getElementById('prescForm').addEventListener('submit', function (e) {
            e.preventDefault();
            const fd = new FormData(this);
            // In a real app you'd POST to server. Here we append to pharmacist list.
            const prescList = document.getElementById('prescList');
            const div = document.createElement('div');
            div.className = 'presc';
            div.innerHTML = `<div><strong>${fd.get('pname')}</strong><small> • Issued ${new Date().toLocaleDateString()}</small><div class="muted">${fd.get('meds')}</div></div><div><button class="btn small" onclick="markFulfilled(this)">Mark Fulfilled</button></div>;`
            prescList.prepend(div);
            alert('e-Prescription issued for ' + fd.get('pname') + '. (Demo)');
            this.reset();
        });

        function startConsult(name) {
            alert('Starting virtual consult with ' + name + ' (video integration placeholder).');
        }
        function viewReport(name) {
            alert('Opening ' + name + ' (demo viewer).');
        }
        function markFulfilled(btn) {
            const row = btn.closest('.presc');
            if (!row) return;
            row.style.opacity = 0.5;
            btn.disabled = true;
            btn.innerText = 'Fulfilled';
        }

        // small accessibility: keyboard nav
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') document.getElementById('navlist').classList.remove('active');
        });
    




  