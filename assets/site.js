/* 小互動：複製按鈕、首頁點店家、文章裡的影片、傳到電腦、新手頁的練習視窗、目錄跟著捲動。沒有這個檔，內容照樣看得到。 */
{
  const root = document.documentElement;
  root.classList.add('js');

  // 複製：按鈕的 data-copy 是要複製的那個元素的 id
  const copyText = async (text) => {
    try { await navigator.clipboard.writeText(text); return true; } catch { /* 改用舊方法 */ }
    const box = document.createElement('textarea');
    box.value = text; box.style.cssText = 'position:fixed;opacity:0';
    document.body.append(box); box.select();
    const ok = document.execCommand('copy'); box.remove(); return ok;
  };
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('.copy');
    if (!b) return;
    const ok = await copyText(document.getElementById(b.dataset.copy).innerText.trim());
    const old = b.dataset.old ??= b.textContent;
    b.textContent = ok ? '複製好了' : '請手動選取';
    setTimeout(() => { b.textContent = old; }, 1800);
  });

  // 首頁：點店家換例子
  const tabs = [...document.querySelectorAll('.tabs [role=tab]')];
  const street = document.querySelector('.street');
  const middle = [.2, .27, .42, .56, .69, .79]; // 手機版：每家店在街景裡的位置
  const show = (i, focus) => {
    tabs.forEach((t, k) => {
      const on = k === i;
      t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    street.style.setProperty('--c', middle[i]);
    document.querySelectorAll('.street [data-i]').forEach((g) => g.classList.toggle('on', +g.dataset.i === i));
    if (focus) tabs[i].focus();
  };
  if (tabs.length) {
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => show(i));
      t.addEventListener('keydown', (e) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (step) { e.preventDefault(); show((i + step + tabs.length) % tabs.length, true); }
      });
    });
    street.addEventListener('click', (e) => {
      const g = e.target.closest('[data-i]');
      if (!g) return;
      show(+g.dataset.i);
      const box = document.querySelector('.ask').getBoundingClientRect();
      if (box.top > innerHeight - 260) document.querySelector('.ask').scrollIntoView({ block: 'end' });
    });
    show(innerWidth < 1000 ? 4 : 0); // 手機先停在民宿，看得到月亮
  }

  // 影片：按了才載入 YouTube 播放器。帶 data-t 的連結（章節、段落旁邊的時間）從那一秒開始播；
  // 沒有這個檔，或按著 Ctrl 點，就照一般連結打開 YouTube。
  const film = document.querySelector('.film');
  if (film) {
    const screen = film.querySelector('.screen');
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[data-t]');
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${film.dataset.id}?autoplay=1&rel=0&playsinline=1&start=${a.dataset.t}`;
      f.title = '影片教學'; f.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture'; f.referrerPolicy = 'strict-origin-when-cross-origin';
      screen.replaceChildren(f); f.focus();
      film.querySelectorAll('.marks a').forEach((m) => m.classList.toggle('on', m.dataset.t === a.dataset.t));
      if (!screen.contains(a)) screen.scrollIntoView({ block: 'center' });
    });
  }

  // 用手機看教學：把這篇的網址傳到自己的電腦（有分享選單就用，沒有就複製網址）
  const send = document.querySelector('.send button');
  if (send) send.addEventListener('click', async () => {
    const url = document.querySelector('link[rel=canonical]')?.href || location.href;
    try { if (navigator.share) { await navigator.share({ title: document.title.split('｜')[0], url }); return; } } catch (e) { if (e.name === 'AbortError') return; }
    send.nextElementSibling.textContent = await copyText(url) ? '網址複製好了，貼到 LINE 傳給自己' : url;
  });

  // 新手頁：練習用的假視窗。只認得 echo 和 whisper，錯誤訊息和真的 Windows 一樣
  const lab = document.querySelector('.lab');
  if (lab) {
    const out = lab.querySelector('.out'), line = lab.querySelector('input'), tell = lab.querySelector('.tell');
    const ok = (k) => lab.querySelector(`[data-do=${k}]`).classList.add('ok');
    lab.querySelector('.term').addEventListener('click', (e) => { if (!e.target.closest('button') && !String(getSelection())) line.focus(); });
    lab.querySelector('form').addEventListener('submit', (e) => {
      e.preventDefault();
      const typed = line.value.trim(), word = typed.split(/\s+/)[0]; let back = '', say = '';
      if (!typed) say = '這一行是空的。先複製上面的指令，貼進來再按 Enter。';
      else if (/^echo$/i.test(word)) {
        back = typed.slice(5) || 'ECHO 已啟動。';
        say = '成功了，電腦照你說的做了。又看到 > 出現，就可以打下一行。'; ok('echo');
      } else if (/^whisper$/i.test(word)) {
        back = `'${word}' 不是內部或外部命令、可執行的程式或批次檔。`;
        say = '這句話是說，電腦找不到 whisper 這個工具：可能還沒裝好、名字打錯，或裝好以後還沒重開視窗。怎麼辦？<a href="#stuck">第三站</a>就教。'; ok('whisper');
      } else say = '這個練習視窗只認得上面兩行，其他指令要到電腦裡真的視窗才有用。';
      out.append(`\nC:\\Users\\你的名字>${typed}\n${back && back + '\n'}`);
      tell.innerHTML = say; line.value = ''; out.scrollTop = out.scrollHeight;
    });
  }

  // 文章目錄：目前讀到哪一段
  const links = [...document.querySelectorAll('.toc a')];
  if (links.length) {
    const heads = links.map((a) => document.getElementById(a.hash.slice(1)));
    const mark = () => {
      let now = 0;
      heads.forEach((h, i) => { if (h && h.getBoundingClientRect().top < 140) now = i; });
      if (innerHeight + scrollY >= document.body.scrollHeight - 4) now = links.length - 1;
      links.forEach((a, i) => a.classList.toggle('now', i === now));
    };
    addEventListener('scroll', mark, { passive: true });
    mark();
  }
}
