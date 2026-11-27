# 🌿 Perplexity Explorer

An interactive, educational web exploration into Language Model uncertainty, token-level conditional probability, surprisal, and perplexity — wrapped in a pastel green botanical aesthetic with blooming flower animations.

---

## ✨ Features

### 1. Token-by-Token Sentence Explorer
- **Step-by-step token reader**: Walk through any sentence token by token.
- **Internal monologue**: For each token, the model asks and answers:  
  > *“How likely did I think this token was, given the tokens before it?”*
- **Start Marker (\`<s>\`)**: The first token is predicted from the model's start marker, so every token gets a real probability.
- **Token Ribbon**: Color-coded tokens based on confidence:
  - 🟢 **Expected** (\(P \ge 0.05\))
  - 🟡 **Moderate** (\(0.005 \le P < 0.05\))
  - 🔴 **Surprising / Rare** (\(P < 0.005\))
- **Live Metrics**: Shows Context (\(w_{<i}\)), Current Token (\(w_i\)), Conditional Probability \(P\), Inverse Surprise Factor \(1/P\), Surprisal in bits (\(-\log_2 P\)), and running perplexity.

### 2. "What Does the Model Predict Next?" (Top 8 Predictions)
- Displays the top 8 continuation tokens the model predicts right after your sentence.
- Includes rank (`#1` through `#8`), standard BPE space notation (`␣`), and exact percentage:
  - `#1 .` — 26.6%
  - `#2 ,` — 14.2%
  - `#3 ␣and` — 12.8%
  - `#4 !` — 8.9%
  - `#5 ␣3` — 3.0%
  - `#6 ␣to` — 2.1%
  - `#7 ␣2` — 2.0%
  - `#8 ␣for` — 1.8%
- **Interactive**: Click any candidate card to append it directly to your sentence and watch the probabilities update live!

### 3. "Try It By Hand" Sandbox
- **Custom Token & Probability Lab**:
  - Type your own tokens and probabilities.
  - Defaults to **3 tokens and probability boxes** (`I`, `␣love`, `␣Python`).
  - Add up to **15 tokens max**.
- **Add Token Button**:
  - Styled as an unbloomed flower bud that **blooms with an explosive petal particle burst** on click!
- **Live Dynamic Table**:
  - Columns: `#`, `Token`, `Probability P`, `1 / P`, `\ln P`, `Surprisal -\log_2(P)`, and `Running PPL`.
- **Step-by-Step Arithmetic Card**:
  - Displays the exact 3-step arithmetic for your custom tokens in real-time.

### 4. Step-by-Step Manual Calculation Guide
- Features the exact canonical formula:
  $$\text{Perplexity} = \left(\frac{1}{P_1} \times \frac{1}{P_2} \times \dots \times \frac{1}{P_N}\right)^{1/N}$$
- Step-by-step arithmetic breakdown:
  1. **Step 1: Multiply all the \(1/P\) values**: \(124.7 \times 51.21 \times 15650 = 9.99\text{e}+7\)
  2. **Step 2: Count the tokens**: \(N = 3\)
  3. **Step 3: Take the \(N\)-th root**: \((9.99\text{e}+7)^{1/3} \approx 464.1\)
- Plain-English interpretation:
  > *“Perplexity ≈ 464.1: on average the model was as unsure as choosing between about 464.1 equally likely tokens.”*
- **"Show My Custom Math Steps"**: Dynamically writes out these exact 3 steps for whatever custom values you typed in Section 2!

---

## 🎨 Botanical Design & Aesthetics
- **Theme**: Fresh pastel greens (`#d8f3dc`, `#74a882`, `#2d6a3f`, `#234e2c`) and soft white card backgrounds. Not dark themed!
- **Corner Creepers & Leaves**: Intricate SVG ivy tendrils, leaves, and buds hugging all 4 corners with a gentle wind sway animation.
- **Flower Blooming Buttons**:
  - Unbloomed flower bud design (green sepals and closed pink petal bud).
  - Hover anticipation: The bud shakes gently with life.
  - Click: Explosive 360° bloom animation + HTML5 Canvas petal particle shower + synthetic botanical chime via Web Audio API.

---

## 🚀 How to Run Locally

You can open `index.html` directly in any web browser, or launch a local server:

```bash
# Using Python
python3 -m http.server 8080
```

Then visit: [http://localhost:8080](http://localhost:8080)
