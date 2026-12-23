
// ==========================================
// PROBABILITAS LAB
// Interactive Probability Calculator
// ==========================================

// KONFIGURASI SEMBILAN KALKULATOR

const calculatorConfig = {
    binomial: {
        title: "Distribusi Binomial",
        description: "Menghitung peluang keberhasilan dalam sejumlah percobaan tetap.",
        example: "Contoh: dari 10 percobaan, peluang berhasil 0,5. Berapa peluang berhasil tepat 5 kali?",
        fields: [
            {
                name: "n",
                label: "Jumlah percobaan (n)",
                value: 10,
                min: 0,
                hint: "Contoh: 10 percobaan."
            },
            {
                name: "p",
                label: "Peluang keberhasilan (p)",
                value: 0.5,
                min: 0,
                max: 1,
                hint: "Masukkan angka 0 sampai 1. Contoh: 0,5."
            },
            {
                name: "k",
                label: "Jumlah keberhasilan (k)",
                value: 5,
                min: 0,
                hint: "Contoh: tepat 5 keberhasilan."
            }
        ]
    },

    geometric: {
        title: "Distribusi Geometrik",
        description: "Menghitung peluang keberhasilan pertama pada percobaan tertentu.",
        example: "Contoh: peluang berhasil setiap percobaan 0,5. Berapa peluang keberhasilan pertama terjadi pada percobaan ke-3?",
        fields: [
            {
                name: "p",
                label: "Peluang keberhasilan (p)",
                value: 0.5,
                min: 0,
                max: 1,
                hint: "Contoh: 0,5 berarti peluang berhasil 50%."
            },
            {
                name: "k",
                label: "Percobaan keberhasilan pertama (k)",
                value: 3,
                min: 1,
                hint: "Contoh: 3 berarti berhasil pertama kali pada percobaan ke-3."
            }
        ]
    },

    hypergeometric: {
        title: "Distribusi Hipergeometrik",
        description: "Menghitung peluang pengambilan sampel tanpa pengembalian.",
        example: "Contoh: ada 20 benda, 8 di antaranya sukses. Diambil 5 benda. Berapa peluang mendapat tepat 2 benda sukses?",
        fields: [
            {
                name: "N",
                label: "Jumlah populasi (N)",
                value: 20,
                min: 1,
                hint: "Contoh: total 20 benda."
            },
            {
                name: "K",
                label: "Jumlah objek sukses (K)",
                value: 8,
                min: 0,
                hint: "Contoh: 8 benda termasuk kategori sukses."
            },
            {
                name: "n",
                label: "Jumlah sampel (n)",
                value: 5,
                min: 0,
                hint: "Contoh: mengambil 5 benda."
            },
            {
                name: "k",
                label: "Jumlah sukses dalam sampel (k)",
                value: 2,
                min: 0,
                hint: "Contoh: ingin mendapatkan tepat 2 benda sukses."
            }
        ]
    },

    poisson: {
        title: "Distribusi Poisson",
        description: "Menghitung peluang banyaknya kejadian dalam suatu interval.",
        example: "Contoh: rata-rata ada 4 pelanggan datang setiap jam. Berapa peluang tepat 3 pelanggan datang?",
        fields: [
            {
                name: "lambda",
                label: "Rata-rata kejadian (λ)",
                value: 4,
                min: 0,
                hint: "Contoh: rata-rata 4 kejadian per jam."
            },
            {
                name: "k",
                label: "Jumlah kejadian (k)",
                value: 3,
                min: 0,
                hint: "Contoh: ingin menghitung peluang tepat 3 kejadian."
            }
        ]
    },

    uniform: {
        title: "Distribusi Uniform",
        description: "Menghitung peluang pada distribusi seragam.",
        example: "Contoh: nilai berada antara 0 sampai 10. Berapa peluang nilai berada antara 2 sampai 6?",
        fields: [
            {
                name: "a",
                label: "Batas bawah distribusi (a)",
                value: 0,
                hint: "Contoh: batas minimum 0."
            },
            {
                name: "b",
                label: "Batas atas distribusi (b)",
                value: 10,
                hint: "Contoh: batas maksimum 10."
            },
            {
                name: "x1",
                label: "Batas interval bawah",
                value: 2,
                hint: "Contoh: mulai dari nilai 2."
            },
            {
                name: "x2",
                label: "Batas interval atas",
                value: 6,
                hint: "Contoh: sampai nilai 6."
            }
        ]
    },

    normal: {
        title: "Distribusi Normal",
        description: "Menghitung peluang berdasarkan rata-rata dan simpangan baku.",
        example: "Contoh: rata-rata nilai 50 dan simpangan baku 10. Berapa peluang nilai berada antara 40 dan 60?",
        fields: [
            {
                name: "mu",
                label: "Rata-rata (μ)",
                value: 50,
                hint: "Contoh: rata-rata nilai adalah 50."
            },
            {
                name: "sigma",
                label: "Simpangan baku (σ)",
                value: 10,
                min: 0.000001,
                hint: "Contoh: simpangan baku 10. Harus lebih dari 0."
            },
            {
                name: "x1",
                label: "Batas interval bawah",
                value: 40,
                hint: "Contoh: nilai dimulai dari 40."
            },
            {
                name: "x2",
                label: "Batas interval atas",
                value: 60,
                hint: "Contoh: nilai sampai 60."
            }
        ]
    },

    standard_normal: {
        title: "Distribusi Normal Standar (Z)",
        description: "Menghitung peluang menggunakan distribusi normal standar.",
        example: "Contoh: berapa peluang nilai Z berada antara -1 dan 1?",
        fields: [
            {
                name: "x1",
                label: "Batas Z bawah",
                value: -1,
                hint: "Contoh: -1."
            },
            {
                name: "x2",
                label: "Batas Z atas",
                value: 1,
                hint: "Contoh: 1."
            }
        ]
    },

    gamma: {
        title: "Distribusi Gamma",
        description: "Menghitung peluang berdasarkan parameter bentuk dan skala.",
        example: "Contoh: parameter bentuk 2, skala 2, dan interval dari 1 sampai 5.",
        fields: [
            {
                name: "alpha",
                label: "Parameter bentuk (α)",
                value: 2,
                min: 0.000001,
                hint: "Contoh: 2. Harus lebih dari 0."
            },
            {
                name: "theta",
                label: "Parameter skala (θ)",
                value: 2,
                min: 0.000001,
                hint: "Contoh: 2. Harus lebih dari 0."
            },
            {
                name: "x1",
                label: "Batas interval bawah",
                value: 1,
                min: 0,
                hint: "Contoh: 1."
            },
            {
                name: "x2",
                label: "Batas interval atas",
                value: 5,
                min: 0,
                hint: "Contoh: 5."
            }
        ]
    },

    beta: {
        title: "Distribusi Beta",
        description: "Menghitung peluang distribusi Beta dalam rentang 0 sampai 1.",
        example: "Contoh: parameter alpha 2, beta 3, dan interval dari 0,2 sampai 0,8.",
        fields: [
            {
                name: "alpha",
                label: "Parameter alpha (α)",
                value: 2,
                min: 0.000001,
                hint: "Contoh: 2. Harus lebih dari 0."
            },
            {
                name: "beta",
                label: "Parameter beta (β)",
                value: 3,
                min: 0.000001,
                hint: "Contoh: 3. Harus lebih dari 0."
            },
            {
                name: "x1",
                label: "Batas interval bawah",
                value: 0.2,
                min: 0,
                max: 1,
                hint: "Contoh: 0,2. Rentang 0 sampai 1."
            },
            {
                name: "x2",
                label: "Batas interval atas",
                value: 0.8,
                min: 0,
                max: 1,
                hint: "Contoh: 0,8. Rentang 0 sampai 1."
            }
        ]
    }
};


// ==========================================
// MENGAMBIL ELEMEN HTML
// ==========================================

const modal = document.getElementById("calculatorModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const inputFields = document.getElementById("inputFields");
const calculatorForm = document.getElementById("calculatorForm");

const resultArea = document.getElementById("resultArea");
const resultValue = document.getElementById("resultValue");
const resultPercentage = document.getElementById("resultPercentage");
const resultFormula = document.getElementById("resultFormula");

const errorMessage = document.getElementById("errorMessage");
const calculateButton = document.getElementById("calculateButton");
const closeModalButton = document.getElementById("closeModal");

let activeCalculator = null;


// ==========================================
// MEMBUKA KALKULATOR
// ==========================================

document.querySelectorAll(".calculator-card").forEach(card => {
    card.addEventListener("click", () => {
        openCalculator(card.dataset.kind);
    });
});


function openCalculator(kind) {
    const config = calculatorConfig[kind];

    if (!config) {
        return;
    }

    activeCalculator = kind;

    modalTitle.textContent = config.title;
    modalDescription.textContent = config.description;

    inputFields.innerHTML = "";

    // Contoh soal
    const exampleBox = document.createElement("div");
    exampleBox.className = "calculator-example";
    exampleBox.textContent = config.example;

    inputFields.appendChild(exampleBox);

    // Membuat input secara otomatis
    config.fields.forEach(field => {
        const group = document.createElement("div");
        group.className = "input-group";

        const label = document.createElement("label");
        label.textContent = field.label;
        label.htmlFor = `field-${field.name}`;

        const input = document.createElement("input");

        input.type = "number";
        input.id = `field-${field.name}`;
        input.name = field.name;
        input.value = field.value;

        // Menghindari masalah input angka desimal
        input.step = "any";

        if (field.min !== undefined) {
            input.min = field.min;
        }

        if (field.max !== undefined) {
            input.max = field.max;
        }

        input.required = true;

        const hint = document.createElement("small");
        hint.textContent = field.hint;

        group.appendChild(label);
        group.appendChild(input);
        group.appendChild(hint);

        inputFields.appendChild(group);
    });

    resultArea.hidden = true;
    errorMessage.hidden = true;

    modal.classList.add("show");
    document.body.style.overflow = "hidden";
}


// ==========================================
// MENUTUP KALKULATOR
// ==========================================

function closeCalculator() {
    modal.classList.remove("show");
    document.body.style.overflow = "";
}

closeModalButton.addEventListener("click", closeCalculator);

modal.addEventListener("click", event => {
    if (event.target === modal) {
        closeCalculator();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeCalculator();
    }
});


// ==========================================
// VALIDASI INPUT
// ==========================================

function validateValues(kind, values) {
    const integerFields = {
        binomial: ["n", "k"],
        geometric: ["k"],
        hypergeometric: ["N", "K", "n", "k"],
        poisson: ["k"]
    };

    const fields = integerFields[kind] || [];

    for (const field of fields) {
        if (!Number.isInteger(values[field])) {
            return `${field} harus berupa bilangan bulat.`;
        }
    }

    if (kind === "binomial") {
        if (values.n < 0 || values.k < 0 || values.k > values.n) {
            return "Pastikan 0 ≤ k ≤ n.";
        }

        if (values.p < 0 || values.p > 1) {
            return "Peluang p harus berada antara 0 dan 1.";
        }
    }

    if (kind === "geometric") {
        if (values.k < 1) {
            return "Percobaan pertama harus minimal 1.";
        }

        if (values.p <= 0 || values.p > 1) {
            return "Peluang p harus lebih dari 0 dan maksimal 1.";
        }
    }

    if (kind === "hypergeometric") {
        if (values.N < 1 || values.K < 0 || values.K > values.N) {
            return "Pastikan 0 ≤ K ≤ N dan N minimal 1.";
        }

        if (values.n < 0 || values.n > values.N) {
            return "Jumlah sampel harus antara 0 dan N.";
        }

        if (values.k < 0 || values.k > values.n ||
            values.k > values.K ||
            values.n - values.k > values.N - values.K) {
            return "Jumlah sukses tidak sesuai dengan populasi dan sampel.";
        }
    }

    if (kind === "poisson" && values.lambda < 0) {
        return "Nilai lambda tidak boleh negatif.";
    }

    if (["uniform", "normal", "standard_normal", "gamma", "beta"].includes(kind)) {
        if (values.x1 >= values.x2) {
            return "Batas interval atas harus lebih besar dari batas bawah.";
        }
    }

    if (kind === "uniform" &&
        (values.a >= values.b ||
         values.x1 < values.a ||
         values.x2 > values.b)) {
        return "Pastikan a < b dan interval berada di antara a dan b.";
    }

    if (kind === "normal" && values.sigma <= 0) {
        return "Simpangan baku harus lebih dari 0.";
    }

    if (kind === "gamma") {
        if (values.alpha <= 0 || values.theta <= 0 || values.x1 < 0) {
            return "Parameter Gamma harus positif dan batas bawah minimal 0.";
        }
    }

    if (kind === "beta") {
        if (values.alpha <= 0 || values.beta <= 0 ||
            values.x1 < 0 || values.x2 > 1) {
            return "Parameter alpha dan beta harus positif. Interval harus dalam 0 sampai 1.";
        }
    }

    return null;
}


// ==========================================
// MENGHITUNG PROBABILITAS
// ==========================================

calculatorForm.addEventListener("submit", async event => {
    event.preventDefault();

    if (!activeCalculator) {
        return;
    }

    const formData = new FormData(calculatorForm);
    const values = {};

    for (const [key, value] of formData.entries()) {
        if (value.trim() === "") {
            showError("Semua parameter harus diisi.");
            return;
        }

        const number = Number(value);

        if (!Number.isFinite(number)) {
            showError("Masukkan angka yang valid.");
            return;
        }

        values[key] = number;
    }

    const validationError = validateValues(activeCalculator, values);

    if (validationError) {
        showError(validationError);
        return;
    }

    errorMessage.hidden = true;
    resultArea.hidden = true;

    calculateButton.disabled = true;
    calculateButton.textContent = "Sedang menghitung...";

    try {
        const response = await fetch("/calculate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                kind: activeCalculator,
                ...values
            })
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(data.error || "Perhitungan tidak berhasil.");
        }

        // Menampilkan hasil
        resultValue.textContent = Number(data.probability).toLocaleString(
            "id-ID",
            {
                maximumFractionDigits: 10
            }
        );

        resultPercentage.textContent =
            Number(data.percentage).toLocaleString(
                "id-ID",
                {
                    maximumFractionDigits: 6
                }
            ) + "%";

        resultFormula.textContent =
            data.formula || "Perhitungan berhasil dilakukan.";

        resultArea.hidden = false;

        resultArea.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });

    } catch (error) {
        showError(error.message || "Terjadi kesalahan saat menghitung.");
    } finally {
        calculateButton.disabled = false;
        calculateButton.innerHTML = 'Hitung Probabilitas <span>→</span>';
    }
});


// ==========================================
// MENAMPILKAN PESAN ERROR
// ==========================================

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.hidden = false;
    resultArea.hidden = true;
}


// ==========================================
// ANIMASI KARTU SAAT SCROLL
// ==========================================

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll(".calculator-card").forEach(card => {
        observer.observe(card);
    });
}


// ==========================================
// ANIMASI SAAT PINDAH MENU
// ==========================================

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        document.querySelectorAll(".nav-link").forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");
    });
});

console.log("Probabilitas Lab berhasil dimuat.");
