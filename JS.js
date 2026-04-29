document.addEventListener("DOMContentLoaded", () => {

       document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector("form");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const nama = document.querySelector("input[placeholder='Nama Lengkap']").value;
        const email = document.querySelector("input[placeholder='email']").value;
        const password = document.querySelector("input[placeholder='Password']").value;
        const layanan = document.querySelector("select").value;

        // Validasi
        if (!nama || !email || !password || !layanan) {
            alert("Semua data wajib diisi!");
            return;
        }

        // DATA USER (BARU)
       
        const dataUser = {
            id: Date.now(),
            nama: nama,
            email: email,
            layanan: layanan,
            waktu: new Date().toLocaleString()
        };

        console.log("Data Pendaftaran:", dataUser);

        alert(`
Pendaftaran Berhasil 
Nama: ${dataUser.nama}
Email: ${dataUser.email}
Layanan: ${dataUser.layanan}
        `);

        form.reset();
    });

});

    // FUNGSI
    
    function sapa(nama) {
        return "Halo " + nama;
    }

    console.log(sapa("Zaid"));

    const tambah = (a, b) => a + b;
    console.log("Hasil tambah:", tambah(5, 3));

    // IF ELSE
    
    let skor = 80;

    if (skor >= 75) {
        console.log("Lulus");
    } else {
        console.log("Tidak Lulus");
    }

    // LOOP
   
    for (let i = 0; i < 5; i++) {
        console.log("Perulangan ke:", i);
    }

    // DOM MANIPULATION
    
    const judul = document.querySelector("h1");
    const tombol = document.querySelector("#btn");

    if (judul) {
        judul.textContent = "Zaid Cybersecurity ";
        judul.style.color = "#00f0ff";
        judul.style.textShadow = "0 0 10px #00f0ff";
    }

    if (tombol) {
        tombol.addEventListener("click", () => {
            alert("Sistem sedang diproses...");
        });
    }

    // EFEK INPUT (CYBER GLOW)
   
    const inputs = document.querySelectorAll("input, select");

    inputs.forEach(input => {
        input.addEventListener("focus", () => {
            input.style.boxShadow = "0 0 10px #00f0ff";
        });

        input.addEventListener("blur", () => {
            input.style.boxShadow = "none";
        });
    });

    // INTERAKSI FORM
   
    const form = document.querySelector("form");

    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();

            const namaInput = document.querySelector("input[placeholder='Nama Lengkap']");
            const emailInput = document.querySelector("input[placeholder='email']");
            const passwordInput = document.querySelector("input[placeholder='Password']");
            const layanan = document.querySelector("select");

            // VALIDASI
            if (!namaInput.value.trim()) {
                alert("Nama wajib diisi!");
                namaInput.focus();
                return;
            }

            if (!emailInput.value.includes("@")) {
                alert("Email tidak valid!");
                emailInput.focus();
                return;
            }

            if (passwordInput.value.length < 6) {
                alert("Password minimal 6 karakter!");
                passwordInput.focus();
                return;
            }

            if (!layanan.value) {
                alert("Pilih layanan terlebih dahulu!");
                return;
            }

            // SIMULASI DATA
            const dataUser = {
                nama: namaInput.value,
                email: emailInput.value,
                layanan: layanan.value
            };

            console.log("User mendaftar:", dataUser);

            alert(`Pendaftaran berhasil!
Nama: ${dataUser.nama}
Layanan: ${dataUser.layanan}`);

            form.reset();
        });
    }

    // WHATSAPP BUTTON
   
    const waBtn = document.querySelector(".whatsapp-button");

    if (waBtn) {
        waBtn.addEventListener("click", () => {
            const nomor = "6281234567890"; // ganti
            const pesan = "Halo Zaid Sec, saya tertarik dengan layanan cybersecurity";

            window.open(`https://wa.me/${nomor}?text=${encodeURIComponent(pesan)}`, "_blank");
        });
    }

    // SMOOTH SCROLL
   
    document.querySelectorAll("a[href^='#']").forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute("href"))
                .scrollIntoView({
                    behavior: "smooth"
                });
        });
    });

});