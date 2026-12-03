// 사이트 공용 비밀번호 게이트 — wonju.html·PasswordGate와 같은 키를 쓴다(한 번 풀면 전체가 풀린다).
(function () {
  var HASH = '2cced5d066fff9d26a47d29a4e3c2cabe95c48fef49f690da20c28576f1571b2';
  var KEY = 'plan-auth-v1';
  var root = document.documentElement;
  function unlock() { root.classList.remove('locked'); var g = document.getElementById('gate'); if (g) g.remove(); }
  try { if (localStorage.getItem(KEY) === HASH) { unlock(); return; } } catch (e) {}
  function sha256(t) {
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)).then(function (b) {
      return Array.from(new Uint8Array(b)).map(function (x) { return x.toString(16).padStart(2, '0'); }).join('');
    });
  }
  document.addEventListener('DOMContentLoaded', function () {
    var g = document.createElement('form');
    g.id = 'gate';
    g.innerHTML = '<label for="gate-pw">비밀번호</label><input id="gate-pw" type="password" inputmode="numeric" autocomplete="current-password" autofocus><button type="submit">열기</button><p id="gate-msg" role="alert"></p>';
    document.body.appendChild(g);
    g.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var v = document.getElementById('gate-pw').value.trim();
      if (!v) return;
      sha256(v).then(function (h) {
        if (h === HASH) { try { localStorage.setItem(KEY, HASH); } catch (e) {} unlock(); }
        else { document.getElementById('gate-msg').textContent = '비밀번호가 달라요'; }
      });
    });
  });
})();
