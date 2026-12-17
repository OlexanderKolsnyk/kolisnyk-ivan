const $=s=>document.querySelector(s)
const names=['Втрата доходу','Накопичення на дитину','Пенсія — фінансова свобода','Захист капіталу','Фінансові паразити']
const questions=['Хто забезпечить родину?','Чи матиме дитина фінансовий старт?','На що житиму в старості?','Як не втратити накопичене?','Куди непомітно зникають мої гроші?']
const paths=[
'M12 22S3 19 3 10V5l9-3 9 3v5q0 8-9 12M8 12l3 3 5-6',
'M5 9Q8 4 15 6l4-2v5l3 2v5l-3 1-1 4h-3l-1-2H9l-1 2H5v-4Q2 14 5 9M4 12Q0 12 2 9m14 2h.3M9 9h4',
'M3 21v-4h3v4zm7 0v-8h3v8zm7 0V9h3v12zM3 12l6-6 4 2 7-6m-5 0h5v5',
'M2 9l5-6h10l5 6-10 13L2 9h20M7 3l5 19 5-19M9 9l3-6 3 6',
'M9 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0M21 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0M1 19v-4q0-5 6-4m16 8v-4q0-5-6-4M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M7 21q0-5 5-5t5 5',
'M1 8l11-5 11 5-11 5zM5 10v6q7 6 14 0v-6m3-1v8',
'M2 20q10 4 20-1M6 20l1-5h10l1 5M3 3l4 12h11M5 9h14v6M4 12h13',
'M20 10V6H4a2 2 0 0 1 0-4h13v4M2 4v15q0 2 2 2h16v-5M22 10h-6a3 3 0 0 0 0 6h6zM17 13h.2']
const icon=i=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[i]+'"/></svg>'
const reader=$('#reader'),booking=$('#booking'),form=$('form'),send=$('#send'),topic=$('#topic'),day=$('#day'),hour=$('#hour')
const features=['Фінансовий захист','Накопичення','Інвестиції','Фінансова незалежність']
const steps=['Оцінимо, як довго родина зможе покривати витрати у разі втрати доходу.','Для кожної мети визначимо суму, термін і щомісячний внесок.','Порівняємо ризики, комісії та умови доступу до коштів.','Розрахуємо, який капітал потрібен для бажаного рівня життя на пенсії.']
features.forEach((f,i)=>{
 $('#features').insertAdjacentHTML('beforeend','<a href="#plan">'+icon(i)+'<span>'+f+'</span></a>')
 $('#steps').insertAdjacentHTML('beforeend','<details><summary>'+icon(i)+f+'</summary><p>'+steps[i]+'</p></details>')
})
$('#steps details').open=true
names.forEach((n,i)=>{
 topic.add(new Option(n))
 const b=document.createElement('button')
 b.innerHTML=icon([4,5,6,0,7][i])+'<span>'+questions[i]+'</span><small>Читати статтю</small>'
 $('#cards').append(b)
 b.onclick=()=>{
 const a=$('article')
 a.innerHTML='<h2 id="title">'+n+'</h2>'
 articles[i].forEach((p,j)=>{
 let el=document.createElement(!j||/^\d+\. /.test(p)||p.length<75&&p.endsWith('?')?'h3':'p')
 el.textContent=p
 a.append(el)
 })
 $('#discuss').onclick=()=>{reader.close();book(i+1)}
 reader.showModal();reader.scrollTop=0
 }
})
function menu(open){$('nav').classList.toggle('show',open);$('#menu').setAttribute('aria-expanded',open)}
$('#menu').onclick=()=>menu(!$('nav').classList.contains('show'))
$('nav').onclick=()=>menu(false)
document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.parentElement.close())
const now=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Kyiv',dateStyle:'short',timeStyle:'short',hourCycle:'h23'}).format(new Date())
function edit(){form.hidden=false;send.hidden=true;hour.setCustomValidity('')}
function book(i){menu(false);edit();topic.selectedIndex=i;day.min=now().slice(0,10);booking.showModal()}
document.querySelectorAll('[data-book]').forEach(b=>b.onclick=()=>book(0))
$('#edit').onclick=edit
day.oninput=hour.oninput=()=>hour.setCustomValidity('')
form.onsubmit=e=>{
 e.preventDefault()
 if(day.value+' '+hour.value<=now()){hour.setCustomValidity('Виберіть майбутній час за Києвом.');hour.reportValidity();return}
 $('textarea').value='Добрий день, Іване! Хочу записатися на консультацію. Тема — '+topic.value+'. Мені зручно '+day.value.split('-').reverse().join('.')+' о '+hour.value+' за Києвом. Чи вільний цей час?'
 form.hidden=true;send.hidden=false;$('#copy').textContent='Скопіювати текст';$('#copy').focus()
}
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText($('textarea').value);$('#copy').textContent='Текст скопійовано ✓'}
 catch{$('textarea').select();$('#copy').textContent='Скопіюйте виділений текст'}
}
document.querySelectorAll('a[href^="https"]').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'})
