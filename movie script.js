const FALLBACK_CATALOGUE = [{"id": 1, "title": "Godzilla vs Kong", "genre": "Action", "year": "2021", "description": "A clash of legendary Titans threatens the balance of the world.", "image": "godzilla.jpg", "trailer": "https://youtu.be/sgnRFpzOKa4"}, {"id": 2, "title": "Spider-Man", "genre": "Action", "year": "2021", "description": "A young hero faces danger while learning what responsibility means.", "image": "spiderman.jpg", "trailer": "https://youtu.be/62bIsvRcPv0"}, {"id": 3, "title": "John Wick", "genre": "Action", "year": "2014", "description": "A retired assassin is pulled back into a dangerous world.", "image": "john wick.webp", "trailer": "https://youtu.be/qEVUtrk8_B4"}, {"id": 4, "title": "Uncharted", "genre": "Adventure", "year": "2022", "description": "A treasure hunter follows clues on an action-packed adventure.", "image": "uncharted!.jpg", "trailer": "https://youtu.be/eHp3MbsCbMg"}, {"id": 5, "title": "Doomsday", "genre": "Action", "year": "2008", "description": "A team enters a quarantined region to find a cure.", "image": "doomsday.jpg", "trailer": "https://youtu.be/Wb8Tq_HD4E8"}, {"id": 6, "title": "Superwoman", "genre": "Action", "year": "2024", "description": "A determined heroine discovers the strength to protect others.", "image": "superwoman.jpg", "trailer": "https://youtu.be/s1-pfiVMKAs"}, {"id": 7, "title": "Man vs Bee", "genre": "Comedy", "year": "2022", "description": "A house sitter finds himself in a ridiculous battle with a bee.", "image": "Man Vs Bee.jpg", "trailer": "https://youtu.be/YQ1vN_91KO0"}, {"id": 8, "title": "Big Momma's House 3", "genre": "Comedy", "year": "2011", "description": "An undercover assignment turns into a hilarious adventure.", "image": "BigMomma.jpg", "trailer": "https://youtu.be/0bnDBexQ-Yw"}, {"id": 9, "title": "White Chicks", "genre": "Comedy", "year": "2004", "description": "Two agents take on an unusual undercover assignment.", "image": "Whitechicks.jpg", "trailer": "https://youtu.be/aeVkbNka9HM"}, {"id": 10, "title": "The Little Man", "genre": "Comedy", "year": "2006", "description": "A small crook causes big trouble in a comedy of errors.", "image": "little.jpg", "trailer": "https://youtu.be/n6ir-qPI2PU"}, {"id": 11, "title": "One Piece", "genre": "Anime", "year": "1999", "description": "A crew of pirates sets sail in search of the ultimate treasure.", "image": "Monkey D.jpg", "trailer": "https://youtu.be/3Gmo0EXHyKg"}, {"id": 12, "title": "Jujutsu Kaisen", "genre": "Anime", "year": "2020", "description": "A student enters a world of curses and supernatural battles.", "image": "Jujutsu kaisen.jpg", "trailer": "https://youtu.be/pkKu9hLT-t8"}, {"id": 13, "title": "Sakamoto Days", "genre": "Anime", "year": "2025", "description": "A former legendary hitman tries to live a peaceful family life.", "image": "Sakamoto Days.jpg", "trailer": "https://youtu.be/EwWkyHaSmkE"}, {"id": 14, "title": "Solo Leveling", "genre": "Anime", "year": "2024", "description": "The weakest hunter gains a mysterious power to level up.", "image": "solo leveling.jpg", "trailer": "https://youtu.be/LrNvF8gcJPM"}, {"id": 15, "title": "365 Days", "genre": "Romance", "year": "2020", "description": "A complicated romance unfolds during an unexpected encounter.", "image": "365 DNI Movie.jpg", "trailer": "https://youtu.be/GBC6t4PFYt4"}, {"id": 16, "title": "The Voyeurs", "genre": "Thriller", "year": "2021", "description": "A couple becomes fascinated by the lives of their neighbours.", "image": "The Voyeurs.jpg", "trailer": "https://youtu.be/WPYZb3n6-YM"}, {"id": 17, "title": "After", "genre": "Romance", "year": "2019", "description": "A college student experiences a life-changing relationship.", "image": "After.jpg", "trailer": "https://youtu.be/kU_uZ93zlrk"}, {"id": 18, "title": "Me Before You", "genre": "Romance", "year": "2016", "description": "An unlikely friendship changes two lives.", "image": "Me before you.jpg", "trailer": "https://youtu.be/T0MmkG_nG1U"}, {"id": 19, "title": "Hanna", "genre": "Series", "year": "2019", "description": "A young woman with extraordinary skills searches for her place in the world.", "image": "hanna.jpg", "trailer": "https://youtu.be/hnUk3A0jzjM"}, {"id": 20, "title": "Wednesday", "genre": "Series", "year": "2022", "description": "A clever student investigates strange mysteries at her academy.", "image": "Wednesday.jpg", "trailer": "https://youtu.be/11OEJh827cY"}, {"id": 21, "title": "Squid Game", "genre": "Series", "year": "2021", "description": "Contestants enter a high-stakes competition with life-changing consequences.", "image": "Squidgames.jpg", "trailer": "https://youtu.be/3d6MypL1LKg"}, {"id": 22, "title": "Stranger Things", "genre": "Series", "year": "2016", "description": "Friends uncover supernatural secrets in their small town.", "image": "stranger things.jpg", "trailer": "https://youtu.be/tTZ9QOR4Q7Y"}, {"id": 23, "title": "The Umbrella Academy", "genre": "Series", "year": "2019", "description": "Estranged siblings reunite to solve a family mystery.", "image": "the umbrella.jpg", "trailer": "https://youtu.be/JAjiP2YanQ4"}, {"id": 24, "title": "The Last of Us", "genre": "Series", "year": "2023", "description": "Two survivors travel through a dangerous post-apocalyptic world.", "image": "the last of us.jpg", "trailer": "https://youtu.be/SyVSQRxGytU"}];
let catalogue = [];
const $ = (selector) => document.querySelector(selector);

function showToast(message){const toast=$('#toastMessage');

if(!toast)return;toast.textContent=message;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2200)}

function getSavedList(){try{return JSON.parse(localStorage.getItem('sunplayMyList')||'[]')}catch(error){return []}}

function saveList(list){localStorage.setItem('sunplayMyList',JSON.stringify(list))}

function isSaved(id){return getSavedList().includes(Number(id))}

function cardMarkup(movie){
	const saved=isSaved(movie.id);
	return `<article class="video-card"><div class="poster-wrap"><img src="${escapeHTML(movie.image)}" alt="${escapeHTML(movie.title)} poster" loading="lazy" onerror="this.src='backg.jpg'"></div><h3>${escapeHTML(movie.title)}</h3><p class="meta">${escapeHTML(movie.genre)} · ${escapeHTML(movie.year)}</p><p class="description">${escapeHTML(movie.description)}</p><div class="card-actions"><a class="btn btn-sun" href="${escapeHTML(movie.trailer)}" target="_blank" rel="noopener noreferrer">Watch trailer</a><button class="btn btn-outline-sun save-button" data-id="${movie.id}">${saved?'Remove':'＋ My List'}</button></div></article>`}

function escapeHTML(value){
	return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}

function renderCards(container,items){
	if(!container)return;container.innerHTML=items.map(cardMarkup).join('');container.querySelectorAll('.save-button').forEach(button=>button.addEventListener('click',()=>toggleSaved(Number(button.dataset.id))))}

function toggleSaved(id){let list=getSavedList();

if(list.includes(id)){list=list.filter(item=>item!==id);showToast('Removed from My List')}

else{list.push(id);showToast('Added to My List')}saveList(list);refreshVisiblePage()}

function refreshVisiblePage(){const page=document.body.dataset.page;

if(page==='my-list'){const list=getSavedList();

const items=catalogue.filter(movie=>list.includes(movie.id));renderCards($('#myListGrid'),items);
if($('#myListEmpty'))$('#myListEmpty').hidden=items.length>0}else if(page==='browse'||page==='category'){filterAndRender()}
	else if(page==='home'){renderCards($('#homeGrid'),catalogue.slice(0,8))}}

function filterAndRender(){const search=($('#searchInput')?.value||'').trim().toLowerCase();

const genre=$('#genreFilter')?.value||'All';const category=document.body.dataset.category||'';

const filtered=catalogue.filter(movie=>{const text=(movie.title+' '+movie.description).toLowerCase();
	
	const matchesText=text.includes(search);const matchesGenre=genre==='All'||movie.genre.toLowerCase()===genre.toLowerCase();
	
	const matchesCategory=!category||movie.genre.toLowerCase()===category.toLowerCase()||(category==='Thriller'&&movie.genre==='Thriller');
	
	return matchesText&&matchesGenre&&matchesCategory});renderCards($('#catalogueGrid'),filtered);if($('#resultCount'))$('#resultCount').textContent=`${filtered.length} title(s)`;

if($('#emptyMessage'))$('#emptyMessage').hidden=filtered.length>0}

async function loadCatalogue(){
	const status=$('#resultCount');

if(status)status.textContent='Loading titles…';


try{const response=await fetch('catalogue.json');

if(!response.ok)throw new Error('Catalogue request failed');

const data=await response.json();

if(!Array.isArray(data))throw new Error('Invalid catalogue data');catalogue=data; 

if(status)status.textContent='Catalogue loaded'}catch(error){catalogue=FALLBACK_CATALOGUE;

if(status)status.textContent='Showing built-in catalogue (offline fallback)';console.info('Using catalogue fallback:',error.message)}refreshVisiblePage()}

document.addEventListener('DOMContentLoaded',()=>{const menu=$('#menuToggle');
	
	if(menu)menu.addEventListener('click',()=>$('#mainNav')?.classList.toggle('open'));$('#searchInput')?.addEventListener('input',filterAndRender);$('#genreFilter')?.addEventListener('change',filterAndRender);const form=$('#demoForm');if(form)form.addEventListener('submit',event=>{event.preventDefault();const name=$('#demoName').value.trim();const email=$('#demoEmail').value.trim();const code=$('#demoCode').value.trim();const message=$('#formMessage');if(name.length<2||!email.includes('@')||code.length<4){message.textContent='Please check the fields and try again.';message.style.color='#ff8c8c';return}message.textContent=`Welcome, ${name}! This demo form was validated. No account was created.`;message.style.color='#ffb703';form.reset()});loadCatalogue()});
