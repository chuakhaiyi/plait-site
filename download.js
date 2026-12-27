document.querySelectorAll('[data-file]').forEach(e => { e.textContent = FILE; });
$('get').href = GET; $('hash').textContent = HASH; $('cmd').textContent = `(Get-FileHash "$HOME\\Downloads\\${FILE}").Hash.ToLower()`;
function started() { $('title').textContent = 'Plait is downloading.'; $('getT').textContent = 'Download again'; $('sub').textContent = 'While you wait: Windows will probably show a warning when you open it. That is expected, and the steps below show what to press.'; }
$('get').addEventListener('click', started);
// A download button on another page leads here with #start. It is removed so that a reload does not download again.
if (location.hash === '#start') { history.replaceState(null, '', location.pathname); started(); location.href = GET; }
document.querySelectorAll('[data-copy]').forEach(b => { b.onclick = async () => { try { await navigator.clipboard.writeText($(b.dataset.copy).textContent); $('said').textContent = 'Copied.'; } catch { $('said').textContent = 'Copying did not work. Select the text and press Ctrl+C.'; } }; });
