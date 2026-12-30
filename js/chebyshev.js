// ヘッダー背景：第一種チェビシェフ多項式 T_n(x) = cos(n·arccos x) を描く。
// x∈[-1,1] をキャンバスの幅に、T_n(x)∈[-1,1] を高さに対応させる。

(() => {
  const MAX_ORDER = 12;       // T_1 ～ T_12 を描く
  const SAMPLES = 600;        // 1曲線あたりの分割数
  const SWEEP_MS = 900;       // 光る次数が1つ進むまでの時間
  const COLOR_ODD = '46, 229, 157';
  const COLOR_EVEN = '56, 189, 248';

  const canvas = document.getElementById('flow');
  const ctx = canvas.getContext('2d');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize() {
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
  }

  // x = cosθ と置くと T_n(x) = cos(nθ)。振動が細かい両端ほど点が密になる。
  function drawCurve(n) {
    const { width, height } = canvas;
    ctx.beginPath();
    for (let k = 0; k <= SAMPLES; k++) {
      const theta = Math.PI * (1 - k / SAMPLES);
      const px = (Math.cos(theta) + 1) / 2 * width;
      const py = (1 - Math.cos(n * theta)) / 2 * (height - 2) + 1;
      if (k === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }

  // 次数 n の強調度 (0～1)。phase に近い次数ほど明るい。
  function glow(n, phase) {
    if (reducedMotion) return 0;
    const distance = Math.abs(n - 1 - phase);
    return Math.max(0, 1 - Math.min(distance, MAX_ORDER - distance));
  }

  function draw(time) {
    const phase = (time / SWEEP_MS) % MAX_ORDER;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let n = 1; n <= MAX_ORDER; n++) {
      const s = glow(n, phase);
      const color = n % 2 ? COLOR_ODD : COLOR_EVEN;
      ctx.strokeStyle = `rgba(${color}, ${0.16 + 0.5 * s})`;
      ctx.lineWidth = 1 + s;
      drawCurve(n);
    }

    if (!reducedMotion) requestAnimationFrame(draw);
  }

  addEventListener('resize', () => {
    resize();
    if (reducedMotion) draw(0);  // 静止表示のときは描き直しが必要
  });
  resize();
  draw(0);
})();
