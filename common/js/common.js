////////////////// section内 animation 関数
function updateSectionAnimations(activePage) {
  const allAnimations = document.querySelectorAll('[data-animation]');
  allAnimations.forEach((el) => {
    el.classList.remove('added');
  });
  if (!activePage) return;
  const activePageItems = activePage.querySelectorAll('[data-animation]');
  requestAnimationFrame(() => {
    activePageItems.forEach((el) => {
      el.classList.add('added');
    });
  });
}




gsap.registerPlugin(ScrollTrigger);
////////////////// GSAP ポインター 関数
function initPointerEffect() {
  const dot = document.getElementById('cuDot');
  const ring = document.getElementById('cuRing');
  const dotX = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power2" });
  const dotY = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power2" });
  const ringX = gsap.quickTo(ring, "x", { duration: 0.55, ease: "power3" });
  const ringY = gsap.quickTo(ring, "y", { duration: 0.55, ease: "power3" });
  window.addEventListener("pointermove", (e) => {
    dotX(e.clientX);
    dotY(e.clientY);
    ringX(e.clientX);
    ringY(e.clientY);
  });
  ////// [data-link]にポインターが乗った時
  const links = document.querySelectorAll('[data-link]');
  links.forEach((link) => {
    link.addEventListener('mouseenter', () => {
      ring.classList.add('is-active')
    });
    link.addEventListener('mouseleave', () => {
      ring.classList.remove('is-active')
    });
  });
};

////////////////// GSAP タイピングアニメーション 関数
function typingAnimation() {
  const out = document.querySelector("#twOut");
  const full = "こんにちは Hello 你好";
  const state = { n: 0 };
  gsap.to(state, { //nをfull.lengthに変化
    n: full.length,
    duration: 2.2,
    ease: "none",
    snap: { n: 1 },
    onUpdate: () => {
      out.textContent = full.slice(0, state.n);
    },
    onComplete: () => {
      gsap.to("#twWrap", {
        opacity: 0,
        duration: 1,
      })
    }
  });
  gsap.to("#twCaret", {//opacity0に変化
    opacity: 0,
    duration: 1,
    repeat: -1,
    yoyo: true,
    ease: "steps(1)"
  });
}
////////////////// GSAP ハイブリッドスクロール 横スクロール 関数
function horizontalScroll() {
  const sections = document.querySelectorAll('[data-section]');
  let currentId = '';
  const currentNumsLine = document.querySelector('[data-currentNumLine]');
  const currentNums = document.querySelector('[data-currentNum]');
  const currentTtls = document.querySelector('[data-currentTtl]');
  const navLinks = document.querySelectorAll('a[href^="#"]');
  const datas = [
    {
      id: 'HELLO',
      num: '01',
      color: '#000',
    },
    {
      id: 'DESIGN',
      num: '02',
      color: '#f886d2',
    },
    {
      id: 'FRONTEND',
      num: '03',
      color: '#000',
    },
    {
      id: 'CONTACT',
      num: '04',
      color: '#f886d2',
    }
  ];

  //初期設定 関数
  function initialization() {
    const firstData = datas[0];
    currentId = firstData.id;
    history.replaceState(null, '', `#${firstData.id}`);

    const firstSection = document.querySelector(`#${currentId}`);
    if (currentId) {
      updateSectionAnimations(firstSection);
    }

    currentNums.textContent = firstData.num;
    currentTtls.textContent = firstData.id;
    currentNumsLine.style.color = firstData.color;
    currentNums.style.color = firstData.color;
    currentTtls.style.color = firstData.color;
  }
  initialization();

  // ページ番号・タイトルの切り替え
  function updateCurrentInfo(data) {
    const tl = gsap.timeline();
    tl.to([currentNums, currentTtls], {
      y: -12,
      autoAlpha: 0,
      duration: 0.2,
      ease: 'power1.in',
      onComplete: () => {
        currentNums.textContent = data.num;
        currentTtls.textContent = data.id;
        currentNumsLine.style.color = data.color;
        currentNums.style.color = data.color;
        currentTtls.style.color = data.color;
      }
    });
    tl.fromTo([currentNums, currentTtls], {
      y: 12,
      autoAlpha: 0,
    }, {
      y: 0,
      autoAlpha: 1,
      duration: 0.4,
      ease: 'power2.out',
    });
  }

  //横スクロールのアニメーションを設定
  const hzTween = gsap.to("#hzTrack", { //横方向に自身の幅の -75% 移動
    xPercent: -75,//パネル3枚なら -66.6666（= -100 × (枚数-1) / 枚数）
    ease: "none",
    scrollTrigger: { //スクロールトリガー
      trigger: "#hzSec",
      start: "top top",
      end: "bottom bottom",
      scrub: 0.5,
      onUpdate: () => { //スクロールの進捗が変化するたび初期設定を更新
        sections.forEach(section => {
          const rect = section.getBoundingClientRect();
          if (rect.left <= window.innerWidth / 2 && rect.right > window.innerWidth / 2) {
            const id = section.id;
            if (currentId !== id) {
              currentId = id;
              history.replaceState(null, '', `#${id}`);
              updateSectionAnimations(section);
              const currentData = datas.find((data) => data.id === id);
              if (currentData) {
                updateCurrentInfo(currentData);
              }
            }
          }
        });
      }
    }
  });
  ScrollTrigger.create({ //スクロール停止時、1/3間隔（各パネルの位置）にピタッと吸着させる
    trigger: '#hzSec',
    start: "top top",
    end: "bottom bottom",
    snap: {
      snapTo: 1 / 3,
      duration: 1.2,
      ease: "power3.out"
    }
  });
  navLinks.forEach((link) => { //グロナビクリックで流れるように遷移
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href').replace('#', '');
      const targetIndex = datas.findIndex((data) => data.id === targetId);
      if (targetIndex !== -1) { // findIndexは、見つからなかったときに-1を返す
        e.preventDefault();
        const st = hzTween.scrollTrigger;
        const progress = targetIndex / (datas.length - 1);// 0番目なら 0、1番目なら 1/3、2番目なら 2/3、3番目なら 1 の進捗率
        const targetScrollY = st.start + (st.end - st.start) * progress;
        window.scrollTo({
          top: targetScrollY,
          behavior: 'smooth'
        });
      }
    });
  });
}
////////////////// GSAP canvas ダスト 関数
function initCanvasDust() {
  const canvas = document.querySelectorAll('[data-dustcanvas]');
  canvas.forEach((canvas) => {
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight * 0.40;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.shadowBlur = 20;
    ctx.shadowColor = 'rgba(255, 255, 255, 1)';
    const dusts = [];
    for (let i = 0; i < 20; i++) {
      dusts.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3,
      })
    }
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      dusts.forEach((dust) => {
        dust.x += dust.speedX;
        dust.y += dust.speedY;
        ctx.beginPath();
        // 外側の光
        ctx.shadowBlur = 20;
        ctx.shadowColor = 'rgba(255, 255, 255, 0.15)';
        // 円のグラデーション
        const gradient = ctx.createRadialGradient(
          dust.x, dust.y, 0,
          dust.x, dust.y, 22
        );
        gradient.addColorStop(0, 'rgba(255, 255, 255, 0.3)');
        gradient.addColorStop(0.25, 'rgba(255, 255, 255, 0.12)');
        gradient.addColorStop(0.6, 'rgba(255, 255, 255, 0.04)');
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(dust.x, dust.y, 22, 0, Math.PI * 2);
        ctx.fill();
        // 光の設定をリセット
        ctx.shadowBlur = 0;
      });
      requestAnimationFrame(draw);
    }//描画処理の関数
    draw();
    gsap.to(canvas, {//5秒ごとの往復ループを無限に繰り返し
      duration: 5,
      repeat: -1,
      repeatRefresh: true,
      yoyo: true,
    });
  });
}
////////////////// GSAP グリッチ 関数
// function initGlitchEffect() {
//   const jolt = (sel, sign) => gsap.to(sel, {
//     x: () => gsap.utils.random(-7, 7) * sign,
//     y: () => gsap.utils.random(-4, 4),
//     duration: 0.1,
//     ease: "steps(1)",
//     repeat: -1,
//     repeatRefresh: true,
//   });
//   jolt(".gl-01", 1);
//   jolt(".gl-02", -1);
// };




document.addEventListener('DOMContentLoaded', () => {
  ////// [data-gloNav]のアニメーション
  const gloNavs = document.querySelectorAll('[data-gloNav]');
  gloNavs.forEach((gloNav) => {
    gloNav.classList.add('added');
  });

  initPointerEffect();
  // typingAnimation();
  horizontalScroll();
  initCanvasDust();
  // initGlitchEffect();
});





