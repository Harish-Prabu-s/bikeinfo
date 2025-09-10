document.addEventListener('DOMContentLoaded', function(){
  const saved = localStorage.getItem('theme') || 'dark';
  if(saved==='dark') document.documentElement.classList.add('dark');
  const toggles = document.querySelectorAll('[data-toggle-theme]');
  toggles.forEach(t=> t.addEventListener('click', ()=>{
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
  }));
});