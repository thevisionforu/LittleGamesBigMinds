const descriptions=[
 'Stack two or three cups with help. Keep the invitation simple and celebrate trying together.',
 'Invite your child to copy a simple tower. Take turns adding cups and noticing what keeps it steady.',
 'Design two stable towers together and compare them. Invite your child to explain their ideas.'
];
document.querySelectorAll('[data-age]').forEach(button=>button.addEventListener('click',()=>{
 document.querySelectorAll('[data-age]').forEach(other=>other.setAttribute('aria-pressed',String(other===button)));
 document.getElementById('age-title').textContent='For '+button.textContent.toLowerCase();
 document.getElementById('age-text').textContent=descriptions[Number(button.dataset.age)];
}));
document.getElementById('prompt').addEventListener('click',function(){
 const text=document.getElementById('prompt-text');text.hidden=!text.hidden;
 this.textContent=text.hidden?'Reveal a parent prompt':'Hide the parent prompt';
 this.setAttribute('aria-expanded',String(!text.hidden));
});
document.getElementById('prompt').setAttribute('aria-expanded','false');
document.getElementById('prompt').setAttribute('aria-controls','prompt-text');
