import { useCallback, useEffect, useState } from 'react';

const NAV_EVENT = 'forma:navigate';

export function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

export function navigateTo(to: string): void {
  if (to.startsWith('http://') || to.startsWith('https://') || to.startsWith('tel:') || to.startsWith('mailto:')) {
    window.location.href = to;
    return;
  }

  // Keep static /realizacja/ as a real page load
  if (to === '/realizacja' || to.startsWith('/realizacja/')) {
    window.location.href = to;
    return;
  }

  const url = new URL(to, window.location.origin);
  const targetPath = normalizePath(url.pathname);
  const targetHash = url.hash;
  const currentPath = normalizePath(window.location.pathname);

  if (targetPath === currentPath) {
    if (targetHash) {
      window.history.pushState({}, '', targetPath + targetHash);
      scrollToHash(targetHash);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    window.dispatchEvent(new CustomEvent(NAV_EVENT));
    return;
  }

  window.history.pushState({}, '', targetPath + targetHash);
  window.dispatchEvent(new CustomEvent(NAV_EVENT));

  if (targetHash) {
    requestAnimationFrame(() => {
      setTimeout(() => scrollToHash(targetHash), 60);
    });
  } else {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }
}

export function scrollToHash(hash: string): void {
  const rawId = hash.replace(/^#/, '');
  if (!rawId) return;
  const id = rawId === 'konfigurator' && !document.getElementById('konfigurator') ? 'wycena' : rawId;
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export function usePathname(): string {
  const [pathname, setPathname] = useState<string>(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const sync = () => setPathname(normalizePath(window.location.pathname));
    window.addEventListener('popstate', sync);
    window.addEventListener(NAV_EVENT, sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener(NAV_EVENT, sync);
    };
  }, []);

  return pathname;
}

export function useNavigate() {
  return useCallback((to: string) => navigateTo(to), []);
}

export function useDocumentMeta(meta: { title: string; description: string; canonicalPath: string }) {
  useEffect(() => {
    document.title = meta.title;

    let descEl = document.querySelector('meta[name="description"]');
    if (!descEl) {
      descEl = document.createElement('meta');
      descEl.setAttribute('name', 'description');
      document.head.appendChild(descEl);
    }
    descEl.setAttribute('content', meta.description);

    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    const cleanPath = meta.canonicalPath === '/' ? '/' : meta.canonicalPath;
    canonicalEl.setAttribute('href', `https://www.formatarasyogrody.pl${cleanPath}`);
  }, [meta.title, meta.description, meta.canonicalPath]);
}
