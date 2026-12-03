// /drama 전용 비밀번호 게이트. 사이트의 다른 페이지(plan-auth-v1)와는 비밀번호·키가 다르다.
(function () {
  var HASH = '9234ed3dbed83846041570e5c0d09294cd6b34d6cc7dde8893aeecb8e32b4007';
  var KEY = 'drama-auth-v1';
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
    g.innerHTML = '<label for="gate-pw">비밀번호</label><input id="gate-pw" type="password" autocomplete="current-password" autocapitalize="off" spellcheck="false" autofocus><button type="submit">열기</button><p id="gate-msg" role="alert"></p>';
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
