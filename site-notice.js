/* 누리집 정비 알림 (2026-12-29 넣음)
   내리는 법: 아래 SHOW 를 false 로 바꿔 이 파일 하나만 다시 올리면 됩니다. */
(function () {
  var SHOW = false;
  var KEY = 'waa-notice-202701-closed';
  if (!SHOW) return;
  /* 정비하는 동안에는 쪽에 원래 있던 알림(2026 파일럿 알림)을 띄우지 않습니다.
     쪽의 글은 고치지 않고 가리기만 하므로, SHOW 를 false 로 바꾸면 원래 알림이 돌아옵니다. */
  function hideOld() {
    var st = document.createElement('style');
    st.textContent = '#notice{display:none !important}';
    document.head.appendChild(st);
    /* 원래 알림은 0.7초 뒤에 뜨면서 화면을 못 움직이게 잠급니다. 그 잠금을 풉니다. */
    function unlock() { if (document.documentElement.style.overflow === 'hidden') document.documentElement.style.overflow = ''; }
    setTimeout(unlock, 800); setTimeout(unlock, 2000);
  }
  if (document.getElementById('notice')) hideOld();
  try { if (sessionStorage.getItem(KEY)) return; } catch (e) {}

  function open() {
    var css = document.createElement('style');
    css.textContent =
      '.waa-nt-back{position:fixed;inset:0;z-index:9999;background:rgba(22,24,43,.55);display:flex;align-items:center;justify-content:center;padding:20px}' +
      '.waa-nt-box{background:#F7F5EF;color:#16182B;max-width:440px;width:100%;border-top:6px solid #F2A93B;border-radius:4px;padding:30px 28px 24px;box-shadow:0 18px 50px rgba(22,24,43,.35);font-family:inherit;line-height:1.75;word-break:keep-all}' +
      '.waa-nt-box h2{margin:0 0 12px;font-size:22px;font-weight:700;letter-spacing:-.02em}' +
      '.waa-nt-box p{margin:0 0 8px;font-size:17px}' +
      '.waa-nt-box button{margin-top:16px;width:100%;padding:13px 0;font:inherit;font-size:17px;font-weight:600;color:#F7F5EF;background:#16182B;border:0;border-radius:4px;cursor:pointer}' +
      '.waa-nt-box button:focus-visible{outline:3px solid #E4572E;outline-offset:3px}';
    document.head.appendChild(css);

    var back = document.createElement('div');
    back.className = 'waa-nt-back';
    back.innerHTML =
      '<div class="waa-nt-box" role="dialog" aria-modal="true" aria-labelledby="waa-nt-title">' +
      '<h2 id="waa-nt-title">누리집을 정비하고 있습니다</h2>' +
      '<p>2027년 1월 초에 정비를 마치고 새 모습으로 찾아뵙겠습니다.</p>' +
      '<p>그동안 일부 내용이 바뀌거나 잠시 보이지 않을 수 있습니다.</p>' +
      '<button type="button">닫기</button>' +
      '</div>';
    function close() {
      back.remove(); css.remove();
      document.removeEventListener('keydown', onKey);
      try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
    }
    function onKey(e) { if (e.key === 'Escape') close(); }
    back.addEventListener('click', function (e) { if (e.target === back) close(); });
    back.querySelector('button').addEventListener('click', close);
    document.addEventListener('keydown', onKey);
    document.body.appendChild(back);
    back.querySelector('button').focus();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', open);
  else open();
})();
