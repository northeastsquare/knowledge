/* 知识库全局导航 —— 每个页面末尾引入 <script src="nav.js"></script> 即可 */
(function () {
  'use strict';

  /* ---------- 单一数据源：分类与页面 ---------- */
  var HOME = { title: '机器人学习知识库', href: 'index.html' };
  var CATS = [
    {
      id: 'MAP', name: 'VLA 总览', items: [
        { t: 'VLA 发展史｜从模块化到闭环具身', h: 'VLA-发展历程.html' },
        { t: '半年进展观测记录｜2026 年 5—11 月', h: '半年进展-2026下半年.html' },
        { t: 'Google / DeepMind 的 VLA 发展史', h: 'Google-VLA-发展历程.html' },
        { t: 'Physical Intelligence（π）的工作全景', h: 'PI-工作全景.html' },
        { t: '具身世界模型发展史｜从 Dreamer 到 WAM', h: '具身世界模型-发展历程.html' },
        { t: '复现 OpenPI：改进项归因与仿真环境选型', h: 'openpi-reproduction.html' }
      ]
    },
    {
      id: '00', name: '专题 · 方法对比', items: [
        { t: '为什么要取 log？（交互推导）', h: '为什么取log.html' },
        { t: '主干 A / 主干 B：两台机器拆开看', h: '两条主干-拆机手册.html' },
        { t: 'Beta 分布：别慌球星卡（交互）', h: 'Beta分布-球星卡.html' },
        { t: 'Gamma 分布：等待时钟（交互）', h: 'Gamma分布-等待时钟.html' },
        { t: '指数分布：等待的数学（交互）', h: '指数分布-等待的数学.html' },
        { t: '概率分布博物馆：从赌局到 AI', h: '概率分布博物馆.html' },
        { t: '网页数学公式显示原理', h: '网页数学公式显示原理.html' },
        { t: '大规模 GPU 训练加速：一图看懂', h: 'gpu-training-frameworks.html' },
        { t: 'RLinf RL 方法：原理视角对比', h: 'RLinf-RL原理对比.html' },
        { t: 'RLinf 里的 RL 方法详细对比', h: 'RLinf-RL方法对比.html' },
        { t: 'VLA 强化学习方法全景对比', h: 'VLA-RL-方法全景对比.html' },
        { t: 'Diffusion Policy：扩散动作策略', h: 'DiffusionPolicy-论文解读.html' },
        { t: 'FastWAM：训练时想象，执行时直达动作', h: 'FastWAM-论文解读.html' },
        { t: 'RoboTrack：机器人视频点跟踪的考卷与练习册', h: 'RoboTrack-论文解读.html' },
        { t: '点跟踪（TAP）发展史：PIPs → CoTracker3 → CoWTracker', h: '点跟踪TAP-发展历程.html' },
        { t: 'AllTracker：一帧对所有帧的稠密点跟踪', h: 'AllTracker-论文解读.html' },
        { t: 'ACT 动作分块 Transformer · LeRobot 全图解', h: 'LeRobot-ACT-算法详解.html' },
        { t: 'DAgger 数据聚合 · 论文算法与 LeRobot 实现', h: 'DAgger-算法详解.html' },
        { t: 'DART 噪声注入模仿学习', h: 'DART-噪声注入模仿学习-论文解读.html' },
        { t: 'HIL-SERL 人在环真机强化学习 · 论文与 LeRobot 实现', h: 'HIL-SERL-算法详解.html' },
        { t: 'DETR 目标检测 Transformer · ACT 的母体', h: 'DETR-算法详解.html' },
        { t: 'OpenVLA vs π 系列：动作怎么生成', h: 'OpenVLA-vs-pi系列-对比.html' },
        { t: '代码索引：关键概念的官方实现', h: '代码索引.html' }
      ]
    },
    {
      id: '01', name: 'π 系列 VLA', items: [
        { t: 'π0', h: 'pi0-论文解读.html' },
        { t: 'π0 · 中英对照译文', h: 'pi0-论文中英对照.html' },
        { t: 'FAST / π0-FAST', h: 'FAST-论文解读.html' },
        { t: '实时动作分块（RTC）· 论文解读', h: 'RTC-实时动作分块-论文解读.html' },
        { t: '训练时 RTC', h: 'RTC-训练时-论文解读.html' },
        { t: 'π0.5 · 精读', h: 'pi0.5-论文解读.html' },
        { t: 'π0.5 · 测验', h: 'pi0.5_论文测验_精美版.html' },
        { t: '知识隔离（KI）', h: 'KI-知识隔离-论文解读.html' },
        { t: 'π0.6', h: 'pi0.6-论文解读.html' },
        { t: 'MEM · 多尺度具身记忆', h: 'MEM-多尺度具身记忆-论文解读.html' },
        { t: 'π0.7 · 精读', h: 'pi0.7-论文解读.html' },
        { t: 'π0.7 · 问答卡', h: 'pi0.7_问答学习卡.html' },
        { t: 'π1 · 动作原生预训练', h: 'pi1-论文解读.html' }
      ]
    },
    {
      id: '02', name: 'VLA 与强化学习', items: [
        { t: 'VLA × RL 路线图（总览）', h: 'VLA-RL-路线图.html' },
        { t: 'RL Token', h: 'RL-Token-论文解读.html' },
        { t: 'RL Token · 漫画分镜版', h: 'RLToken-漫画分镜解读.html' },
        { t: 'πRL', h: 'piRL-论文解读.html' },
        { t: 'Object-Centric Residual RL', h: 'ObjectCentric-RL-论文解读.html' },
        { t: 'RL-100', h: 'RL-100-论文解读.html' },
        { t: 'CFGRL：扩散引导即策略改进', h: 'CFGRL-论文解读.html' },
        { t: 'DynamicVLA', h: 'DynamicVLA-论文解读.html' },
        { t: 'PUMA', h: 'PUMA-论文解读.html' },
        { t: 'Qwen-VLA', h: 'Qwen-VLA-论文解读.html' },
        { t: 'Realtime-VLA FLASH', h: 'Realtime-VLA-论文解读.html' },
        { t: 'SmolVLA', h: 'SmolVLA-论文解读.html' }
      ]
    },
    {
      id: '03', name: '数据与 3D 视觉', items: [
        { t: 'InternData-A1', h: 'InternData-A1-论文解读.html' },
        { t: 'D4RT', h: 'D4RT_study_cards.html' }
      ]
    }
  ];

  var cur = '';
  try { cur = decodeURIComponent((location.pathname.split('/').pop() || '')); } catch (e) { cur = ''; }
  var isHome = cur === '' || cur === 'index.html';

  /* ---------- 样式（自包含，深色 chrome，不依赖页面主题变量） ---------- */
  var css = [
    '.kb-navbar{position:fixed;top:0;left:0;right:0;height:48px;z-index:99990;display:flex;align-items:center;gap:14px;padding:0 16px;background:#0f1c26;border-bottom:1px solid rgba(255,255,255,.09);box-shadow:0 1px 0 rgba(0,0,0,.25);font-family:"IBM Plex Sans",-apple-system,"Segoe UI","Microsoft YaHei","PingFang SC",sans-serif;}',
    '.kb-brand{display:inline-flex;align-items:center;gap:9px;text-decoration:none;color:#e7eef4;font-family:"IBM Plex Mono",ui-monospace,Consolas,monospace;font-size:12px;letter-spacing:.14em;text-transform:uppercase;white-space:nowrap;}',
    '.kb-brand b{color:#3fb0d0;font-weight:600;}',
    '.kb-brand:hover b{color:#8fd3e6;}',
    '.kb-cur{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#9db0bd;font-size:12.5px;letter-spacing:.02em;}',
    '.kb-concepts{color:#8fd3e6;text-decoration:none;white-space:nowrap;font-size:13px;}',
    '.kb-concepts:hover,.kb-concepts:focus-visible{text-decoration:underline;text-underline-offset:4px;}',
    '@media(max-width:560px){.kb-brand-label{display:none}.kb-navbar{gap:10px;padding:0 12px}.kb-menu,.kb-concepts{flex-shrink:0}}',
    '.kb-menu{display:inline-flex;align-items:center;gap:8px;background:transparent;color:#c7d4de;border:1px solid rgba(255,255,255,.22);border-radius:999px;padding:6px 13px;cursor:pointer;font-family:"IBM Plex Mono",ui-monospace,Consolas,monospace;font-size:12px;letter-spacing:.06em;transition:border-color .15s ease,color .15s ease,background .15s ease;}',
    '.kb-menu:hover{border-color:#3fb0d0;color:#fff;background:rgba(63,176,208,.12);}',
    '.kb-menu svg{width:14px;height:14px;flex:none;}',
    '.kb-backdrop{position:fixed;inset:0;z-index:99995;background:rgba(5,10,15,.55);backdrop-filter:blur(2px);opacity:0;pointer-events:none;transition:opacity .2s ease;}',
    '.kb-open .kb-backdrop{opacity:1;pointer-events:auto;}',
    '.kb-drawer{position:fixed;top:0;left:0;bottom:0;width:min(340px,88vw);z-index:99999;background:#0e1a24;border-right:1px solid rgba(255,255,255,.09);transform:translateX(-102%);transition:transform .24s cubic-bezier(.2,.7,.2,1);display:flex;flex-direction:column;box-shadow:12px 0 40px rgba(0,0,0,.4);}',
    '.kb-open .kb-drawer{transform:translateX(0);}',
    '.kb-drawer-head{display:flex;align-items:center;justify-content:space-between;padding:16px 18px;border-bottom:1px solid rgba(255,255,255,.09);}',
    '.kb-drawer-head .t{color:#e7eef4;font-family:"IBM Plex Serif","Noto Serif SC","Songti SC",serif;font-size:16px;font-weight:600;}',
    '.kb-drawer-head .close{background:transparent;border:1px solid rgba(255,255,255,.22);color:#c7d4de;border-radius:8px;width:30px;height:30px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;font-size:16px;line-height:1;}',
    '.kb-drawer-head .close:hover{color:#fff;border-color:#3fb0d0;}',
    '.kb-scroll{flex:1;overflow-y:auto;padding:10px 0 24px;}',
    '.kb-home{display:block;margin:6px 12px 4px;padding:10px 14px;border-radius:8px;text-decoration:none;color:#3fb0d0;font-weight:600;font-size:14px;}',
    '.kb-home:hover{background:rgba(63,176,208,.1);}',
    '.kb-cat{margin:14px 12px 2px;}',
    '.kb-cat .lab{display:flex;align-items:baseline;gap:9px;color:#9db0bd;font-family:"IBM Plex Mono",ui-monospace,Consolas,monospace;font-size:11px;letter-spacing:.12em;text-transform:uppercase;padding:0 6px 6px;}',
    '.kb-cat .lab .no{color:#3fb0d0;font-weight:600;}',
    '.kb-item{position:relative;display:block;margin:1px 12px;padding:8px 14px 8px 30px;border-radius:8px;text-decoration:none;color:#c7d4de;font-size:13.5px;line-height:1.5;}',
    '.kb-item:hover{background:rgba(255,255,255,.06);color:#fff;}',
    '.kb-item.on{background:rgba(63,176,208,.14);color:#eaf6fa;font-weight:600;}',
    '.kb-item.on::before{content:"";position:absolute;left:12px;top:50%;transform:translateY(-50%);width:7px;height:7px;border-radius:50%;background:#3fb0d0;}',
    '.kb-item .ar{position:absolute;right:12px;top:50%;transform:translateY(-50%);opacity:0;color:#3fb0d0;font-family:"IBM Plex Mono",monospace;transition:opacity .15s ease;}',
    '.kb-item:hover .ar{opacity:1;}',
    'body.kb-locked{overflow:hidden;}',
    'body{padding-top:48px;}'
  ].join('\n');

  function mount() {
    if (document.querySelector('.kb-navbar')) return;

    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    var root = document.createElement('div');
    root.className = 'kb-root';

    var itemsHtml = CATS.map(function (cat) {
      var lis = cat.items.map(function (it) {
        var on = (cur === it.h) ? ' on' : '';
        return '<a class="kb-item' + on + '" href="' + it.h + '"><span>' + it.t + '</span><span class="ar">→</span></a>';
      }).join('');
      return '<div class="kb-cat"><div class="lab"><span class="no">' + cat.id + '</span>' + cat.name + '</div>' + lis + '</div>';
    }).join('');

    root.innerHTML =
      '<nav class="kb-navbar">' +
        '<a class="kb-brand" href="' + HOME.href + '" aria-label="机器人学习知识库首页"><b>KB</b><span class="kb-brand-label">/ ROBOTIC LEARNING</span></a>' +
        '<span class="kb-cur">' + (isHome ? HOME.title : (cur === 'concepts.html' ? '关键概念索引' : '研读档案')) + '</span>' +
        '<a class="kb-concepts" href="concepts.html">概念索引</a>' +
        '<button class="kb-menu" type="button" aria-label="打开目录">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>目录' +
        '</button>' +
      '</nav>' +
      '<div class="kb-backdrop"></div>' +
      '<aside class="kb-drawer">' +
        '<div class="kb-drawer-head"><span class="t">知识库目录</span><button class="close" type="button" aria-label="关闭">×</button></div>' +
        '<div class="kb-scroll">' +
          '<a class="kb-home' + (isHome ? ' on' : '') + '" href="' + HOME.href + '">← 返回首页</a>' +
          '<a class="kb-home' + (cur === 'concepts.html' ? ' on' : '') + '" href="concepts.html">按概念串读 →</a>' +
          itemsHtml +
        '</div>' +
      '</aside>';

    document.body.appendChild(root);

    function setOpen(v) {
      root.classList.toggle('kb-open', v);
      document.body.classList.toggle('kb-locked', v);
    }
    var menu = root.querySelector('.kb-menu');
    var close = root.querySelector('.kb-drawer-head .close');
    var backdrop = root.querySelector('.kb-backdrop');
    menu.addEventListener('click', function () { setOpen(true); });
    close.addEventListener('click', function () { setOpen(false); });
    backdrop.addEventListener('click', function () { setOpen(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && root.classList.contains('kb-open')) setOpen(false);
    });
  }

  // Concept destinations may live inside a quiz answer or a collapsed detail.
  function revealConcept() {
    var id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch (e) { return; }
    if (id.indexOf('concept-') !== 0) return;
    var target = document.getElementById(id);
    if (!target) return;
    for (var node = target; node && node !== document.body; node = node.parentElement) {
      if (node.tagName === 'DETAILS') node.open = true;
      if (node.classList.contains('card')) node.classList.add('revealed');
      if (node.classList.contains('qa')) node.classList.add('open');
      if (node.classList.contains('anim')) node.classList.add('in');
    }
    requestAnimationFrame(function () { target.scrollIntoView({ block: 'start' }); });
  }

  function start() { mount(); revealConcept(); }
  window.addEventListener('hashchange', revealConcept);
  document.addEventListener('click', function (event) {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    var link = event.target.closest('a[href]');
    if (!link) return;
    var url = new URL(link.href, location.href);
    if (url.origin === location.origin && url.pathname === location.pathname &&
        url.search === location.search && url.hash === location.hash) revealConcept();
  });
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
