(function () {
  'use strict';

  var $ = function (s) { return document.querySelector(s); };

  // ---------- Local Storage helpers ----------
  function load(key, fallback) {
    try {
      var v = localStorage.getItem(key);
      return v === null ? fallback : JSON.parse(v);
    } catch (e) { return fallback; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage unavailable */ }
  }
  function pad(n) { return String(n).padStart(2, '0'); }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

  // ---------- Greeting, clock, custom name ----------
  var userName = load('dash_name', '');

  function greetingFor(hour) {
    if (hour >= 5 && hour < 12) return 'Good Morning';
    if (hour >= 12 && hour < 18) return 'Good Afternoon';
    if (hour >= 18 && hour < 22) return 'Good Evening';
    return 'Good Night';
  }

  function updateClock() {
    var now = new Date();
    $('#time').textContent = pad(now.getHours()) + ':' + pad(now.getMinutes()) + ':' + pad(now.getSeconds());
    $('#date').textContent = now.toLocaleDateString('en-US', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });
    $('#greeting').textContent = greetingFor(now.getHours()) + (userName ? ', ' + userName : '');
  }

  $('#nameInput').value = userName;
  $('#nameForm').addEventListener('submit', function (e) {
    e.preventDefault();
    userName = $('#nameInput').value.trim();
    save('dash_name', userName);
    updateClock();
  });

  updateClock();
  setInterval(updateClock, 1000);

  // ---------- Light / dark mode ----------
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    $('#themeBtn').textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
  }
  var savedTheme = load('dash_theme', null);
  if (!savedTheme) {
    savedTheme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  applyTheme(savedTheme);
  $('#themeBtn').addEventListener('click', function () {
    var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    save('dash_theme', next);
  });

  // ---------- Focus timer (25 minutes) ----------
  var FOCUS_SECONDS = 25 * 60;
  var remaining = FOCUS_SECONDS;
  var endTime = 0;
  var tick = null;

  function showTimer() {
    $('#timer').textContent = pad(Math.floor(remaining / 60)) + ':' + pad(remaining % 60);
  }
  function stopTimer() {
    if (tick) {
      clearInterval(tick);
      tick = null;
      remaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
    }
    $('#startBtn').disabled = false;
    showTimer();
  }
  function startTimer() {
    if (tick || remaining <= 0) return;
    $('#timerMsg').textContent = 'Focus time. You can do this.';
    $('#startBtn').disabled = true;
    endTime = Date.now() + remaining * 1000;
    tick = setInterval(function () {
      remaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
      showTimer();
      if (remaining === 0) {
        clearInterval(tick);
        tick = null;
        $('#startBtn').disabled = false;
        $('#timerMsg').textContent = 'Time’s up. Take a short break.';
      }
    }, 250);
  }
  function resetTimer() {
    if (tick) { clearInterval(tick); tick = null; }
    remaining = FOCUS_SECONDS;
    $('#startBtn').disabled = false;
    $('#timerMsg').textContent = '';
    showTimer();
  }
  $('#startBtn').addEventListener('click', startTimer);
  $('#stopBtn').addEventListener('click', function () {
    stopTimer();
    $('#timerMsg').textContent = 'Paused.';
  });
  $('#resetBtn').addEventListener('click', resetTimer);
  showTimer();

  // ---------- To-do list ----------
  var tasks = load('dash_tasks', []);
  var editingId = null;

  function isDuplicate(text, ignoreId) {
    var t = text.trim().toLowerCase();
    return tasks.some(function (x) { return x.id !== ignoreId && x.text.trim().toLowerCase() === t; });
  }
  function saveTasks() { save('dash_tasks', tasks); }

  function renderTasks() {
    var list = $('#taskList');
    list.innerHTML = '';
    if (!tasks.length) {
      var empty = document.createElement('li');
      empty.className = 'empty';
      empty.textContent = 'No tasks yet. Add your first one above.';
      list.appendChild(empty);
      return;
    }
    tasks.forEach(function (task) {
      var li = document.createElement('li');
      if (task.done) li.className = 'done';

      var check = document.createElement('input');
      check.type = 'checkbox';
      check.checked = task.done;
      check.setAttribute('aria-label', 'Mark "' + task.text + '" as done');
      check.addEventListener('change', function () {
        task.done = check.checked;
        saveTasks();
        renderTasks();
      });
      li.appendChild(check);

      if (editingId === task.id) {
        var input = document.createElement('input');
        input.type = 'text';
        input.maxLength = 120;
        input.value = task.text;
        input.setAttribute('aria-label', 'Edit task');
        li.appendChild(input);

        var saveBtn = document.createElement('button');
        saveBtn.type = 'button';
        saveBtn.textContent = 'Save';
        var commit = function () {
          var value = input.value.trim();
          if (!value) { $('#taskMsg').textContent = 'A task can’t be empty.'; return; }
          if (isDuplicate(value, task.id)) { $('#taskMsg').textContent = 'That task already exists.'; return; }
          task.text = value;
          editingId = null;
          $('#taskMsg').textContent = '';
          saveTasks();
          renderTasks();
        };
        saveBtn.addEventListener('click', commit);
        input.addEventListener('keydown', function (e) {
          if (e.key === 'Enter') commit();
          if (e.key === 'Escape') { editingId = null; renderTasks(); }
        });
        li.appendChild(saveBtn);
        setTimeout(function () { input.focus(); }, 0);
      } else {
        var span = document.createElement('span');
        span.className = 'text';
        span.textContent = task.text;
        li.appendChild(span);

        var editBtn = document.createElement('button');
        editBtn.type = 'button';
        editBtn.className = 'ghost';
        editBtn.textContent = 'Edit';
        editBtn.addEventListener('click', function () {
          editingId = task.id;
          $('#taskMsg').textContent = '';
          renderTasks();
        });
        li.appendChild(editBtn);
      }

      var delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'danger';
      delBtn.textContent = 'Delete';
      delBtn.addEventListener('click', function () {
        tasks = tasks.filter(function (x) { return x.id !== task.id; });
        if (editingId === task.id) editingId = null;
        saveTasks();
        renderTasks();
      });
      li.appendChild(delBtn);

      list.appendChild(li);
    });
  }

  $('#taskForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var input = $('#taskInput');
    var text = input.value.trim();
    if (!text) return;
    if (isDuplicate(text)) {
      $('#taskMsg').textContent = 'That task already exists.';
      return;
    }
    tasks.push({ id: uid(), text: text, done: false });
    saveTasks();
    input.value = '';
    $('#taskMsg').textContent = '';
    renderTasks();
  });
  renderTasks();

  // ---------- Quick links ----------
  var defaultLinks = [
    { id: uid() + 'a', name: 'Google', url: 'https://www.google.com' },
    { id: uid() + 'b', name: 'Gmail', url: 'https://mail.google.com' },
    { id: uid() + 'c', name: 'Calendar', url: 'https://calendar.google.com' }
  ];
  var links = load('dash_links', null);
  if (!Array.isArray(links)) {
    links = defaultLinks;
    save('dash_links', links);
  }

  function normalizeUrl(raw) {
    var value = raw.trim();
    if (!/^https?:\/\//i.test(value)) value = 'https://' + value;
    try {
      var u = new URL(value);
      if ((u.protocol !== 'http:' && u.protocol !== 'https:') || u.hostname.indexOf('.') === -1) return null;
      return u.href;
    } catch (e) { return null; }
  }

  function renderLinks() {
    var box = $('#linkList');
    box.innerHTML = '';
    if (!links.length) {
      var empty = document.createElement('p');
      empty.className = 'empty';
      empty.textContent = 'No links yet. Add a site you visit often.';
      box.appendChild(empty);
      return;
    }
    links.forEach(function (item) {
      var wrap = document.createElement('div');
      wrap.className = 'link';

      var a = document.createElement('a');
      a.href = item.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = item.name;
      wrap.appendChild(a);

      var x = document.createElement('button');
      x.type = 'button';
      x.textContent = '×';
      x.setAttribute('aria-label', 'Remove ' + item.name);
      x.addEventListener('click', function () {
        links = links.filter(function (l) { return l.id !== item.id; });
        save('dash_links', links);
        renderLinks();
      });
      wrap.appendChild(x);

      box.appendChild(wrap);
    });
  }

  $('#linkForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('#linkName').value.trim();
    var url = normalizeUrl($('#linkUrl').value);
    if (!name) return;
    if (!url) {
      $('#linkMsg').textContent = 'Enter a valid web address, for example github.com.';
      return;
    }
    links.push({ id: uid(), name: name, url: url });
    save('dash_links', links);
    $('#linkName').value = '';
    $('#linkUrl').value = '';
    $('#linkMsg').textContent = '';
    renderLinks();
  });
  renderLinks();
})();
