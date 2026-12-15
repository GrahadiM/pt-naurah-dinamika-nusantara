(function () {
  const { pathname, search, hash } = window.location;
  if (pathname.endsWith('/index.html')) {
    const cleanRoot = pathname.replace(/\/index\.html$/, '/') || '/';
    window.location.replace(cleanRoot + search + hash);
  } else if (pathname.endsWith('.html')) {
    const cleanPath = pathname.replace(/\.html$/, '');
    window.location.replace(cleanPath + search + hash);
  }
})();