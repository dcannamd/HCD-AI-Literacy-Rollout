// Builds a company link from the admin form.
(function () {
  const $ = (id) => document.getElementById(id);
  function update() {
    const link = HCDPaths.makeOrgLink(`${location.origin}/`, {
      tool: $('tool').value, country: $('country').value,
      industry: $('industry').value === 'general' ? '' : $('industry').value, name: $('org').value,
    });
    $('link').value = link; $('try-link').href = link;
  }
  $('org-form').addEventListener('input', update);
  $('copy-link').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText($('link').value); $('copy-link').textContent = 'Copied ✓'; }
    catch (e) { $('link').select(); }
    setTimeout(() => { $('copy-link').textContent = 'Copy link'; }, 1800);
  });
  update();
})();
