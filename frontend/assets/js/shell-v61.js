/* TeoStudio V61 shell: navigation-only enhancement; existing page nodes and business scripts remain untouched. */
(() => {
  const body = document.body;
  const shell = body?.dataset.shell;
  if (!shell || body.dataset.tsShellReady === '1') return;
  body.dataset.tsShellReady = '1';
  body.classList.add('ts-shell-enabled');

  const icon = name => `<svg class="i" aria-hidden="true"><use href="/assets/icons.svg#${name}"></use></svg>`;
  const groups = [
    { label: 'KHÁM PHÁ', links: [
      ['/2', 'Trang chủ', 'home', 'home'], ['/2#products', 'Tài nguyên', 'folder', 'resources'], ['/rankings.html?return=%2F2', 'Xếp hạng', 'chart', 'rankings']
    ]},
    { label: 'TÀI KHOẢN', links: [
      ['/account.html', 'Tài khoản', 'user', 'account'], ['/account.html?tab=orders', 'Đơn mua', 'download', 'orders']
    ]},
    { label: 'SÁNG TẠO & KIẾM TIỀN', links: [
      ['/seller.html', 'Seller Center', 'store', 'seller'], ['/rent.html', 'Thuê Studio', 'cloud', 'studio'], ['/earn.html', 'Kiếm tiền', 'wallet', 'earn']
    ]},
    { label: 'TRỢ GIÚP', links: [
      ['/privacy.html', 'Quyền riêng tư', 'shield', 'privacy']
    ]}
  ];

  const currentPath = location.pathname.replace(/\/$/, '') || '/';
  const isHome = currentPath === '/' || currentPath === '/2' || currentPath === '/index.html';
  const isAccount = currentPath.endsWith('/account.html');
  const activeKey = isHome ? 'home' : currentPath.endsWith('/topup.html') ? 'topup' : isAccount ? (new URLSearchParams(location.search).get('tab') === 'orders' ? 'orders' : 'account') : currentPath.includes('rankings') ? 'rankings' : currentPath.includes('seller') ? 'seller' : currentPath.includes('rent') ? 'studio' : currentPath.includes('earn') ? 'earn' : '';

  const sidebar = document.createElement('aside');
  sidebar.className = 'ts-sidebar';
  sidebar.setAttribute('aria-label', 'Điều hướng TeoStudio');
  sidebar.innerHTML = `
    <a class="ts-sidebar-brand" href="/2" aria-label="TeoStudio trang chủ"><img src="/assets/brand/logo-mark.svg" alt="" width="32" height="32"><span><b>TÉO STUDIO</b><small>RESOURCE WORKSPACE</small></span></a>
    <button class="ts-sidebar-search" type="button" data-ts-search>${icon('search')}<span>Tìm kiếm tài nguyên</span><kbd>⌘ K</kbd></button>
    <nav class="ts-sidebar-nav" aria-label="Điều hướng chính">
      ${groups.map(group => `<section class="ts-nav-group"><span class="ts-nav-label">${group.label}</span>${group.links.map(([href,label,ico,key]) => `<a class="ts-nav-link${activeKey === key ? ' is-active' : ''}" href="${href}"${activeKey === key ? ' aria-current="page"' : ''} title="${label}">${icon(ico)}<span>${label}</span></a>`).join('')}</section>`).join('')}
    </nav>
    <div class="ts-sidebar-foot"><span class="ts-status-dot"></span><span>Hệ thống tài nguyên</span><small>V62</small></div>`;
  body.insertBefore(sidebar, body.firstChild);

  const mobile = document.createElement('nav');
  mobile.className = 'ts-bottomnav';
  mobile.setAttribute('aria-label', 'Điều hướng nhanh');
  mobile.innerHTML = [
    ['/2', 'Trang chủ', 'home', 'home'],
    ['/2?focus=search', 'Tìm', 'search', 'search'],
    ['/topup.html', 'Nạp ví', 'wallet', 'topup'],
    ['/account.html?tab=orders', 'Đơn mua', 'download', 'orders'],
    ['/account.html', 'Tài khoản', 'user', 'account']
  ].map(([href,label,ico,key]) => `<a href="${href}" class="ts-bottomnav-link${activeKey === key ? ' is-active' : ''}"${activeKey === key ? ' aria-current="page"' : ''}>${icon(ico)}<span>${label}</span></a>`).join('');
  body.appendChild(mobile);

  const searchTrigger = sidebar.querySelector('[data-ts-search]');
  const commandHint = sidebar.querySelector('kbd');
  if (commandHint) commandHint.textContent = document.documentElement.dataset.os === 'mac' ? '⌘ K' : 'Ctrl K';
  const focusSearch = () => {
    const input = document.querySelector('#searchInput, input[type="search"]');
    if (input) { input.focus({ preventScroll: true }); input.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    else location.href = '/2?focus=search';
  };
  searchTrigger?.addEventListener('click', focusSearch);
  mobile.querySelector('a[href="/2?focus=search"]')?.addEventListener('click', event => {
    if (isHome) { event.preventDefault(); document.querySelector('#searchInput')?.focus({ preventScroll: true }); document.querySelector('#products')?.scrollIntoView({ behavior: 'smooth' }); }
  });
  addEventListener('keydown', event => {
    const target = event.target;
    const typing = target && (target.matches?.('input, textarea, select') || target.isContentEditable);
    if (!typing && (event.key === '/' || ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k'))) {
      event.preventDefault(); focusSearch();
    }
  });
  if (new URLSearchParams(location.search).get('focus') === 'search') setTimeout(focusSearch, 150);
})();
