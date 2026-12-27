// Runs before the page is drawn, so the saved theme never flashes.
try{const l=JSON.parse(localStorage.plait||'{}');document.documentElement.dataset.theme=l.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light')}catch{document.documentElement.dataset.theme='light'}
document.documentElement.classList.add('js');
