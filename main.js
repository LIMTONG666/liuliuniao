/* 留留鸟宣传页脚本：读取 site-config.js、填充下载区、滚动淡入。无依赖。 */
(function () {
  'use strict';

  var doc = document;
  var cfg = window.SITE_CONFIG || {};
  var android = cfg.android || {};
  var ios = cfg.ios || {};

  doc.documentElement.classList.add('js');

  function get(path) {
    return path.split('.').reduce(function (obj, key) {
      return obj && obj[key] != null ? obj[key] : '';
    }, cfg);
  }
  function text(value) {
    return typeof value === 'string' ? value.trim() : '';
  }
  // 只接受 http(s)、mailto 或站内相对路径，避免配置里混入 javascript: 之类的地址。
  function safeUrl(value) {
    var url = text(value);
    if (!url) return '';
    if (/^(https?:|mailto:)/i.test(url)) return url;
    if (/^[a-z][a-z0-9+.-]*:/i.test(url)) return '';
    return url;
  }

  // 版本号
  var version = text(cfg.version);
  if (version) {
    doc.querySelectorAll('[data-cfg="version"]').forEach(function (el) {
      el.textContent = version;
    });
  }

  // 规格标签：有值显示值，没值显示「待填」虚线占位
  doc.querySelectorAll('[data-cfg-chip]').forEach(function (el) {
    var value = text(get(el.getAttribute('data-cfg-chip')));
    el.textContent = value || el.getAttribute('data-empty');
    el.classList.toggle('is-empty', !value);
  });

  // 占位按钮被点击时给出提示，而不是静默无反应
  function wirePlaceholder(button, hint, message) {
    button.addEventListener('click', function (event) {
      event.preventDefault();
      hint.hidden = false;
      hint.textContent = message;
      hint.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
  }

  // Android 下载按钮
  var androidBtn = doc.getElementById('android-download');
  var androidHint = doc.getElementById('android-hint');
  var apkUrl = safeUrl(android.downloadUrl);
  if (androidBtn && androidHint) {
    if (apkUrl) {
      androidBtn.href = apkUrl;
      androidBtn.removeAttribute('data-placeholder');
      androidBtn.setAttribute('download', '');
      androidHint.hidden = true;
    } else {
      wirePlaceholder(androidBtn, androidHint,
        '【占位】下载地址尚未配置，请在 site-config.js 中填写 android.downloadUrl。');
    }
  }

  // Android 二维码
  var qrBox = doc.getElementById('android-qr');
  var qrSrc = safeUrl(android.qrImage);
  if (qrBox) {
    if (qrSrc) {
      var img = new Image();
      img.alt = '留留鸟 Android 版下载二维码';
      img.onload = function () {
        qrBox.textContent = '';
        qrBox.classList.remove('is-empty');
        qrBox.appendChild(img);
      };
      img.src = qrSrc;
      qrBox.classList.add('is-empty');
    } else {
      qrBox.classList.add('is-empty');
    }
  }

  // iOS「想要」按钮
  var iosBtn = doc.getElementById('ios-notify');
  var iosHint = doc.getElementById('ios-hint');
  var notifyUrl = safeUrl(ios.notifyUrl);
  if (iosBtn && iosHint) {
    if (notifyUrl) {
      iosBtn.href = notifyUrl;
      iosBtn.removeAttribute('data-placeholder');
      if (/^https?:/i.test(notifyUrl)) {
        iosBtn.target = '_blank';
        iosBtn.rel = 'noopener';
      }
      iosHint.hidden = true;
    } else {
      wirePlaceholder(iosBtn, iosHint,
        '【占位】按钮链接待填（site-config.js 的 ios.notifyUrl）。');
    }
  }

  // 年份
  var year = doc.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  // 滚动淡入
  var items = doc.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-in'); });
    return;
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  items.forEach(function (el) { observer.observe(el); });
})();
