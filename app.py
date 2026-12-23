
from flask import Flask, render_template, request, jsonify
from math import comb, factorial, exp, erf, sqrt, lgamma, isfinite

app = Flask(__name__)


# =====================================
# FUNGSI VALIDASI INPUT
# =====================================

def get_number(data, key):
    try:
        value = float(data[key])
        if not isfinite(value):
            raise ValueError()
        return value
    except (KeyError, TypeError, ValueError):
        raise ValueError(f"Input {key} harus berupa angka yang valid.")


def get_integer(data, key):
    value = get_number(data, key)

    if not value.is_integer():
        raise ValueError(f"Input {key} harus bilangan bulat.")

    return int(value)


# =====================================
# FUNGSI DISTRIBUSI NORMAL
# =====================================

def normal_cdf(x, mean=0, std=1):
    return 0.5 * (
        1 + erf((x - mean) / (std * sqrt(2)))
    )


# =====================================
# INTEGRASI NUMERIK SIMPSON
# =====================================

def simpson(function, a, b, steps=1000):

    if b <= a:
        return 0

    h = (b - a) / steps

    result = function(a) + function(b)

    for i in range(1, steps):
        x = a + i * h

        if i % 2 == 0:
            result += 2 * function(x)
        else:
            result += 4 * function(x)

    return result * h / 3


# =====================================
# MESIN KALKULATOR PROBABILITAS
# =====================================

def calculate(data):

    kind = data.get("kind")

    # BINOMIAL
    if kind == "binomial":

        n = get_integer(data, "n")
        k = get_integer(data, "k")
        p = get_number(data, "p")

        if n < 0 or k < 0 or k > n:
            raise ValueError("Syarat: 0 ≤ k ≤ n.")

        if not 0 <= p <= 1:
            raise ValueError("Peluang p harus antara 0 dan 1.")

        result = (
            comb(n, k) *
            (p ** k) *
            ((1 - p) ** (n - k))
        )

        formula = "P(X=k) = C(n,k) × p^k × (1-p)^(n-k)"

    # GEOMETRIC
    elif kind == "geometric":

        k = get_integer(data, "k")
        p = get_number(data, "p")

        if k < 1 or not 0 < p <= 1:
            raise ValueError("Syarat: k ≥ 1 dan 0 < p ≤ 1.")

        result = ((1 - p) ** (k - 1)) * p

        formula = "P(X=k) = (1-p)^(k-1) × p"

    # HYPERGEOMETRIC
    elif kind == "hypergeometric":

        N = get_integer(data, "N")
        K = get_integer(data, "K")
        n = get_integer(data, "n")
        k = get_integer(data, "k")

        if N < 1 or K < 0 or K > N or n < 0 or n > N:
            raise ValueError("Periksa jumlah populasi dan sampel.")

        if k < 0 or k > K or k > n or n-k > N-K:
            raise ValueError("Nilai k tidak memenuhi syarat.")

        result = (
            comb(K, k) *
            comb(N-K, n-k) /
            comb(N, n)
        )

        formula = "P(X=k) = [C(K,k) × C(N-K,n-k)] / C(N,n)"

    # POISSON
    elif kind == "poisson":

        lam = get_number(data, "lam")
        k = get_integer(data, "k")

        if lam < 0 or k < 0:
            raise ValueError("λ dan k tidak boleh negatif.")

        if lam == 0:
            result = 1 if k == 0 else 0
        else:
            result = (
                exp(-lam) *
                (lam ** k) /
                factorial(k)
            )

        formula = "P(X=k) = (e^-λ × λ^k) / k!"

    # UNIFORM
    elif kind == "uniform":

        a = get_number(data, "a")
        b = get_number(data, "b")
        x1 = get_number(data, "x1")
        x2 = get_number(data, "x2")

        if b <= a or x2 < x1:
            raise ValueError("Pastikan b > a dan x2 ≥ x1.")

        lower = max(a, x1)
        upper = min(b, x2)

        result = max(0, upper - lower) / (b - a)

        formula = "P = panjang interval irisan / (b-a)"

    # NORMAL
    elif kind == "normal":

        mean = get_number(data, "mu")
        std = get_number(data, "sigma")
        x1 = get_number(data, "x1")
        x2 = get_number(data, "x2")

        if std <= 0 or x2 < x1:
            raise ValueError("σ harus positif dan x2 ≥ x1.")

        result = (
            normal_cdf(x2, mean, std) -
            normal_cdf(x1, mean, std)
        )

        formula = "P = Φ((x2-μ)/σ) - Φ((x1-μ)/σ)"

    # NORMAL STANDAR
    elif kind == "normal-standard":

        z1 = get_number(data, "z1")
        z2 = get_number(data, "z2")

        if z2 < z1:
            raise ValueError("Z atas harus ≥ Z bawah.")

        result = normal_cdf(z2) - normal_cdf(z1)

        formula = "P = Φ(Z2) - Φ(Z1)"

    # GAMMA
    elif kind == "gamma":

        alpha = get_number(data, "alpha")
        theta = get_number(data, "theta")
        x1 = get_number(data, "x1")
        x2 = get_number(data, "x2")

        if alpha <= 0 or theta <= 0:
            raise ValueError("Parameter Gamma harus positif.")

        if x1 < 0 or x2 < x1:
            raise ValueError("Interval Gamma tidak valid.")

        normalizer = exp(
            lgamma(alpha) + alpha * __import__("math").log(theta)
        )

        def gamma_pdf(x):
            if x == 0:
                return 1 / normalizer if alpha == 1 else 0

            return (
                x ** (alpha - 1) *
                exp(-x / theta) /
                normalizer
            )

        result = simpson(gamma_pdf, x1, x2)

        formula = "f(x) = x^(α-1)e^(-x/θ) / [Γ(α)θ^α]"

    # BETA
    elif kind == "beta":

        alpha = get_number(data, "alpha")
        beta = get_number(data, "beta")
        x1 = get_number(data, "x1")
        x2 = get_number(data, "x2")

        if alpha <= 0 or beta <= 0:
            raise ValueError("Parameter Beta harus positif.")

        if x1 < 0 or x2 > 1 or x2 < x1:
            raise ValueError("Interval Beta harus antara 0 dan 1.")

        beta_norm = exp(
            lgamma(alpha) +
            lgamma(beta) -
            lgamma(alpha + beta)
        )

        def beta_pdf(x):

            if x <= 0 or x >= 1:
                return 0

            return (
                x ** (alpha - 1) *
                (1 - x) ** (beta - 1) /
                beta_norm
            )

        result = simpson(beta_pdf, x1, x2)

        formula = "f(x) = x^(α-1)(1-x)^(β-1) / B(α,β)"

    else:
        raise ValueError("Kalkulator tidak ditemukan.")

    result = max(0, min(1, result))

    return {
        "probability": result,
        "percentage": result * 100,
        "formula": formula
    }


# =====================================
# HALAMAN UTAMA
# =====================================

@app.route("/")
def home():
    return render_template("index.html")


# =====================================
# API PERHITUNGAN
# =====================================

@app.route("/calculate", methods=["POST"])
def calculate_api():

    try:
        data = request.get_json(force=True)

        result = calculate(data)

        return jsonify({
            "success": True,
            **result
        })

    except ValueError as error:

        return jsonify({
            "success": False,
            "error": str(error)
        }), 400

    except Exception:

        return jsonify({
            "success": False,
            "error": "Terjadi kesalahan perhitungan. Periksa kembali input."
        }), 400


# =====================================
# MENJALANKAN SERVER
# =====================================

if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=8000,
        debug=True
    )
