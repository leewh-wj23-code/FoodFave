/* Restoran数据 */
const restaurantData = {
    "kl-1": { title: "Restoran Yut Kee", rating: "4.6", location: "Kuala Lumpur", cuisine: "Chinese / Hainanese", price: "RM 15-25", desc: "A legendary kopitiam serving authentic Hainanese cuisine since 1928. Old-school charm.", dish: "Hainanese Chicken Chop, Roti Babi", hours: "Tue-Sun: 7:30 AM - 3:00 PM (Closed Mon)", address: "1, Jalan Kamunting, Chow Kit, 50300 KL", img: "images/rec1.jpg" },
    "kl-2": { title: "Village Park Nasi Lemak", rating: "4.8", location: "Kuala Lumpur", cuisine: "Malay", price: "RM 12-20", desc: "Famous for its crispy fried chicken and fragrant Nasi Lemak. Always crowded but worth it.", dish: "Nasi Lemak Ayam Goreng", hours: "Daily: 6:30 AM - 5:30 PM", address: "5, Jalan SS 21/37, Damansara Utama, 47400 PJ", img: "images/rec2.jpg" },
    "kl-3": { title: "Hakka Restaurant", rating: "4.5", location: "Kuala Lumpur", cuisine: "Chinese", price: "RM 30-60", desc: "Authentic Hakka cuisine served in a spacious open-air setting next to Pavilion.", dish: "Steam Boat, Hakka Fried Pork", hours: "Daily: 12pm-3pm, 6pm-11pm", address: "90, Jalan Raja Chulan, 50200 KL", img: "images/rec3.jpg" },
    "kl-4": { title: "Bombay Palace", rating: "4.7", location: "Kuala Lumpur", cuisine: "Indian", price: "RM 50-100", desc: "Award-winning North Indian fine dining. Elegant ambiance and rich curries.", dish: "Chicken Butter Masala, Naan", hours: "Daily: 12pm-2:30pm, 6:30pm-10:30pm", address: "Life Centre, 20, Jalan Sultan Ismail, 50250 KL", img: "images/rec4.jpg" },
    "kl-5": { title: "Troika Sky Dining", rating: "4.9", location: "Kuala Lumpur", cuisine: "Western", price: "RM 100+", desc: "Best view of KLCC Twin Towers with exquisite fusion cuisine.", dish: "Wagyu Beef, Guacamole", hours: "Daily: 5:00 PM - 12:00 AM", address: "Level 23A Tower B, The Troika, 19, Persiaran KLCC, 50450 KL", img: "images/rec5.jpg" },
    "pj-1": { title: "Nasi Lemak Bumbung", rating: "4.7", location: "Petaling Jaya", cuisine: "Malay", price: "RM 6-12", desc: "Famous back-alley Nasi Lemak in Sea Park. Fast service and great vibes.", dish: "Nasi Lemak Ayam Goreng", hours: "Daily: 4:00 PM - 12:00 AM", address: "Jalan 21/11b, Sea Park, 46300 PJ", img: "images/rec6.jpg" },
    "pj-2": { title: "Gooddam", rating: "4.6", location: "Petaling Jaya", cuisine: "Italian", price: "RM 80-150", desc: "Modern Italian dining inspired by Northern Italy. Cozy and romantic.", dish: "Handmade Pasta", hours: "Wed-Mon: 6:30 PM - 10:00 PM", address: "Lot B-G-07, The HUB SS2, 46300 PJ", img: "images/rec7.jpg" },
    "pj-3": { title: "Nippori Bistro", rating: "4.5", location: "Petaling Jaya", cuisine: "Japanese Fusion", price: "RM 40-80", desc: "Japanese-Western fusion in a British colonial setting.", dish: "Deep Fried Camembert, Smoked Duck Pizza", hours: "Daily: 12:00 PM - 10:00 PM", address: "Lot 2 & 3, B Land, PJ", img: "images/rec8.jpg" },
    "pj-4": { title: "Sri Nirwana Maju", rating: "4.6", location: "Bangsar / PJ", cuisine: "Indian", price: "RM 15-25", desc: "Best Banana Leaf Rice in town. Fast service.", dish: "Banana Leaf Rice, Fried Sotong", hours: "Daily: 11:30 AM - 11:00 PM", address: "43, Jln Telawi 3, Bangsar, 59100 KL", img: "images/rec9.jpg" },
    "pj-5": { title: "Fatty Crab", rating: "4.5", location: "Petaling Jaya", cuisine: "Chinese", price: "RM 50-90", desc: "Legendary sweet and sour chili crabs. Simple menu, amazing taste.", dish: "Chili Crab, Toast", hours: "Tue-Sun: 5pm-11pm", address: "2, Jalan SS 24/13, Taman Megah, PJ", img: "images/rec10.jpg" },
    "putra-1": { title: "Mohd Chan", rating: "4.5", location: "Putrajaya", cuisine: "Chinese Muslim", price: "RM 20-40", desc: "Halal Chinese cuisine. Great for families.", dish: "Butter Prawns, Dim Sum", hours: "Daily: 11am-11pm", address: "Jalan Diplomatik, Presint 15, Putrajaya", img: "images/rec11.jpg" },
    "putra-2": { title: "Padi House", rating: "4.4", location: "Putrajaya", cuisine: "Western", price: "RM 25-50", desc: "Cozy cafe serving Western and fusion dishes.", dish: "Pesto Pasta, Chicken Chop", hours: "Daily: 11am-10pm", address: "Galeria PjH, Presint 4, Putrajaya", img: "images/rec12.jpg" },
    "putra-3": { title: "Umai Cafe", rating: "4.6", location: "Putrajaya", cuisine: "Malay", price: "RM 10-20", desc: "Lakeside view with authentic local breakfast.", dish: "Nasi Lemak, Lempeng", hours: "Daily: 8am-11pm", address: "Presint 2, Putrajaya", img: "images/rec13.jpg" },
    "putra-4": { title: "Mios Kitchen", rating: "4.3", location: "Putrajaya", cuisine: "Western", price: "RM 15-30", desc: "Huge portions of Western food at affordable prices.", dish: "Grilled Chicken Chop", hours: "Daily: 12pm-10:30pm", address: "Presint 15, Putrajaya", img: "images/rec14.jpg" },
    "putra-5": { title: "Suki-Ya", rating: "4.2", location: "Putrajaya", cuisine: "Japanese", price: "RM 40-60", desc: "All-you-can-eat Sukiyaki buffet.", dish: "Shabu-shabu", hours: "Daily: 11am-10pm", address: "IOI City Mall, Putrajaya", img: "images/rec15.jpg" }
};

document.addEventListener("DOMContentLoaded", () => {
    try { initMobileMenu(); } catch(e) { console.error("Menu Error", e); }
    try { initTabs(); } catch(e) { console.error("Tabs Error", e); }
    try { initFAQ(); } catch(e) { console.error("FAQ Error", e); }
    try { initSlideshow(); } catch(e) { console.error("Slideshow Error", e); }
    try { initImpact(); } catch(e) { console.error("Impact Error", e); }
    try { initFavourites(); } catch(e) { console.error("Fav Error", e); }
    try { initModal(); } catch(e) { console.error("Modal Error", e); }
    try { initDropdowns(); } catch(e) { console.error("Dropdown Error", e); }
    try { initSearchLogic(); } catch(e) { console.error("Search Error", e); }
});

/* Phone的Menu */
function initMobileMenu() {
    const toggle = document.getElementById('mobile-menu');
    const nav = document.getElementById('nav-list');
    if (toggle && nav) {
        toggle.addEventListener('click', () => {
            toggle.classList.toggle('active');
            nav.classList.toggle('active');
        });
        nav.querySelectorAll('a').forEach(l => l.addEventListener('click', () => {
            toggle.classList.remove('active');
            nav.classList.remove('active');
        }));
    }
}

let slideIndex = 1;
let autoTimer = null;

function initSlideshow() {
    if (document.querySelector(".slideshow-container")) {
        showSlides(slideIndex);
        startAuto();
    }
}
window.plusSlides = function(n) { showSlides(slideIndex += n); resetAuto(); }
window.currentSlide = function(n) { showSlides(slideIndex = n); resetAuto(); }

function showSlides(n) {
    let slides = document.getElementsByClassName("mySlides");
    let dots = document.getElementsByClassName("dot");
    if (slides.length === 0) return;
    if (n > slides.length) slideIndex = 1;
    if (n < 1) slideIndex = slides.length;
    for (let i = 0; i < slides.length; i++) slides[i].style.display = "none";
    for (let i = 0; i < dots.length; i++) dots[i].classList.remove("active");
    slides[slideIndex - 1].style.display = "block";
    if (dots.length > 0) dots[slideIndex - 1].classList.add("active");
}
function startAuto() { autoTimer = setInterval(() => plusSlides(1), 5000); }
function resetAuto() { clearInterval(autoTimer); startAuto(); }

/* Quick View 弹窗 */
function initModal() {
    document.addEventListener('click', function(e) {
        if (e.target.closest('.details-btn') || e.target.closest('.quick-view-btn')) {
            e.preventDefault();
            const card = e.target.closest('.rec-card');
            if (card) {
                const id = card.getAttribute('data-id');
                openModal(id);
            }
        }
        if (e.target.classList.contains('modal-overlay')) closeModal();
    });
}

function openModal(id) {
    const data = restaurantData[id];
    const overlay = document.getElementById('rec-modal');
    
    if (!data || !overlay) return;

    document.getElementById('m-img').src = data.img;
    document.getElementById('m-title').innerText = data.title;
    document.getElementById('m-rating').innerText = data.rating;
    document.getElementById('m-desc').innerText = data.desc;
    document.getElementById('m-dish').innerText = data.dish;
    document.getElementById('m-hours').innerText = data.hours;
    document.getElementById('m-address').innerText = data.address;
    
    document.getElementById('m-tags').innerHTML = `
        <span class="m-tag">${data.location}</span>
        <span class="m-tag">${data.cuisine}</span>
        <span class="m-tag">${data.price}</span>
    `;

    overlay.style.display = 'flex';
    setTimeout(() => overlay.classList.add('show'), 10);
    document.body.style.overflow = 'hidden';
}

window.closeModal = function() {
    const overlay = document.getElementById('rec-modal');
    if (overlay) {
        overlay.classList.remove('show');
        setTimeout(() => { overlay.style.display = 'none'; document.body.style.overflow = ''; }, 300);
    }
}

window.copyAddress = function() {
    const addr = document.getElementById('m-address').innerText;
    navigator.clipboard.writeText(addr);
    alert("Address copied!");
}

window.shareRestaurant = function() {
    const title = document.getElementById('m-title').innerText;
    if (navigator.share) navigator.share({title: title, text: 'Check this out!', url: location.href});
    else alert("Link copied!");
}

/* Search */
function initSearchLogic() {
    const searchInput = document.querySelector('.pill-input');
    const checkboxes = document.querySelectorAll('.dropdown-menu input[type="checkbox"]');
    const cards = document.querySelectorAll('.rec-card');

    if (!searchInput || cards.length === 0) return;

    const executeFilter = () => {
        const term = searchInput.value.toLowerCase().trim(); 
        const activeLoc = getChecked('Location');
        const activeCui = getChecked('Cuisine');
        const activePrc = getChecked('Price');
        const activeDiet = getChecked('Dietary');

        cards.forEach(card => {
            const title = card.querySelector('h3').innerText.toLowerCase();
            const desc = card.querySelector('.desc')?.innerText.toLowerCase() || "";
            const loc = (card.getAttribute('data-location') || "").toLowerCase();
            const cui = (card.getAttribute('data-cuisine') || "").toLowerCase();
            const prc = (card.getAttribute('data-price') || "").toLowerCase();
            
            const allText = (title + " " + desc + " " + loc + " " + cui).toLowerCase();

            const matchSearch = term === "" || allText.includes(term);
            
            const matchLoc = activeLoc.length === 0 || activeLoc.some(l => loc.includes(l.toLowerCase()));
            const matchCui = activeCui.length === 0 || activeCui.some(c => cui.includes(c.toLowerCase()));
            
            const matchPrc = activePrc.length === 0 || activePrc.some(p => prc.includes(p.split(' ')[0].toLowerCase()));
            
            const matchDiet = activeDiet.length === 0 || activeDiet.some(d => allText.includes(d.toLowerCase()));

            if (matchSearch && matchLoc && matchCui && matchPrc && matchDiet) {
                card.style.display = ""; 
            } else {
                card.style.display = "none"; 
            }
        });
    };

    searchInput.addEventListener('input', executeFilter);
    checkboxes.forEach(box => box.addEventListener('change', executeFilter));
}

function getChecked(labelPart) {
    const btns = Array.from(document.querySelectorAll('.dropdown-btn, .dropdown-btn-pill'));
    const target = btns.find(b => b.innerText.includes(labelPart));
    if (!target) return [];
    const parent = target.closest('.dropdown-item');
    if (!parent) return [];
    return Array.from(parent.querySelectorAll('input:checked')).map(cb => cb.parentElement.innerText.trim());
}

function initDropdowns() {
    const items = document.querySelectorAll('.dropdown-item');
    items.forEach(item => {
        const btn = item.querySelector('.dropdown-btn, .dropdown-btn-pill');
        if (btn) {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                items.forEach(i => { if (i !== item) i.classList.remove('active'); });
                item.classList.toggle('active');
            });
            item.querySelectorAll('input').forEach(ip => {
                ip.addEventListener('change', () => {
                    const c = item.querySelectorAll('input:checked').length;
                    if (c > 0) btn.classList.add('has-selection');
                    else btn.classList.remove('has-selection');
                });
            });
        }
    });
    document.addEventListener('click', () => items.forEach(i => i.classList.remove('active')));
    document.querySelectorAll('.dropdown-menu').forEach(m => m.addEventListener('click', e => e.stopPropagation()));
}

function initFavourites() {
    if (document.getElementById("favouriteList")) loadFavourites();
    updateHeartButtons();
    document.body.addEventListener("click", e => {
        const btn = e.target.closest(".heart-btn");
        if (btn) {
            e.preventDefault(); e.stopPropagation();
            toggleFavourite(btn);
        }
    });
}

function toggleFavourite(btn) {
    let favs = JSON.parse(localStorage.getItem("favourites")) || [];
    const card = btn.closest(".rec-card");
    const id = card.getAttribute('data-id');
    const idx = favs.findIndex(f => f.id === id);

    if (idx > -1) {
        favs.splice(idx, 1); 
        localStorage.setItem("favourites", JSON.stringify(favs));
        updateBtn(btn, false);
        
        if (document.getElementById("favouriteList")) loadFavourites();
    } else {
        favs.push({
            id: id,
            imgSrc: card.querySelector("img").src,
            title: card.querySelector("h3").innerText,
            rating: card.querySelector(".rating").innerText.trim(),
            meta: card.querySelector(".meta-row").innerHTML,
            desc: card.querySelector(".desc")?.innerText || "",
            price: card.querySelector(".price")?.innerText || "",
            loc: card.getAttribute('data-location') || "",
            cui: card.getAttribute('data-cuisine') || "",
            prc: card.getAttribute('data-price') || ""
        });
        localStorage.setItem("favourites", JSON.stringify(favs));
        updateBtn(btn, true);
        
        const effect = document.createElement("div");
        effect.classList.add("heart-effect");
        btn.appendChild(effect);
        setTimeout(() => effect.remove(), 600);
    }
    syncBtns(id, idx === -1);
}

function updateBtn(btn, isLiked) {
    if (isLiked) {
        btn.classList.add("liked");
        btn.querySelector(".empty").style.display = "none";
        btn.querySelector(".filled").style.display = "block";
    } else {
        btn.classList.remove("liked");
        btn.querySelector(".empty").style.display = "block";
        btn.querySelector(".filled").style.display = "none";
    }
}

function syncBtns(id, isLiked) {
    document.querySelectorAll(`.rec-card[data-id="${id}"] .heart-btn`).forEach(btn => updateBtn(btn, isLiked));
}

function updateHeartButtons() {
    const ids = (JSON.parse(localStorage.getItem("favourites")) || []).map(f => f.id);
    document.querySelectorAll(".rec-card").forEach(card => {
        const btn = card.querySelector(".heart-btn");
        if (btn) updateBtn(btn, ids.includes(card.getAttribute('data-id')));
    });
}

function loadFavourites() {
    const container = document.getElementById("favouriteList");
    const countEl = document.getElementById("fav-count-num");
    const favs = JSON.parse(localStorage.getItem("favourites")) || [];
    
    if (countEl) countEl.innerText = favs.length;
    
    if (favs.length === 0) {
        container.innerHTML = `<div style="text-align:center; padding:60px 20px; color:#888; width:100%;"><svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="#ddd" style="margin-bottom:20px;"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg><h3 style="font-size:24px; margin-bottom:10px; color:var(--color-text);">No favorites yet!</h3><p style="font-size:16px;">Go explore and save some delicious spots.</p><a href="recommendations.html" class="btn" style="margin-top:20px;">Explore Now</a></div>`;
        return;
    }
    
    container.innerHTML = "";
    favs.forEach(d => {
        container.innerHTML += `
            <div class="rec-card" data-id="${d.id}" data-location="${d.loc}" data-cuisine="${d.cui}" data-price="${d.prc}">
                <div class="rec-img-wrapper">
                    <img src="${d.imgSrc}" class="rec-img">
                    <span class="badge"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg> Verified</span>
                    <button class="heart-btn liked">
                        <svg class="heart-icon empty" style="display:none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                        <svg class="heart-icon filled" style="display:block" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                    </button>
                    <div class="quick-view-overlay"><button class="quick-view-btn">Quick View</button></div>
                </div>
                <div class="rec-content">
                    <div class="rec-header">
                        <h3>${d.title}</h3>
                        <span class="rating">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg> 
                            ${d.rating}
                        </span>
                    </div>
                    <div class="meta-row">${d.meta}</div>
                    <p class="desc">${d.desc}</p>
                    <div class="price-row"><span class="price">${d.price}</span><button class="details-btn">View Details</button></div>
                </div>
            </div>`;
    });
}

function initImpact() {
    const s = document.getElementById('impact-stats');
    if(s) {
        new IntersectionObserver((entries, obs)=>{
            entries.forEach(e=>{
                if(e.isIntersecting) {
                    s.querySelectorAll('.impact-number').forEach(n=>animateNum(n, parseInt(n.dataset.target)));
                    obs.disconnect();
                }
            });
        }).observe(s);
    }
}
function animateNum(e,t) {
    let s=0, i=setInterval(()=>{ s+=t/50; if(s>=t){ e.innerText=t>=1000?t.toLocaleString()+'+':t; clearInterval(i); } else e.innerText=Math.floor(s)>=1000?Math.floor(s).toLocaleString()+'+':Math.floor(s); },30);
}
function initTabs() {
    document.querySelectorAll('.process-tab').forEach(t => t.addEventListener('click', () => {
        document.querySelectorAll('.process-tab').forEach(x => x.classList.remove('active'));
        document.querySelectorAll('.process-content').forEach(c => c.classList.remove('active'));
        t.classList.add('active');
        document.getElementById(t.dataset.tab)?.classList.add('active');
    }));
}
function initFAQ() {
    document.querySelectorAll('.faq-question').forEach(q => q.addEventListener('click', function() {
        this.parentElement.classList.toggle('active');
        const a = this.nextElementSibling;
        if (this.parentElement.classList.contains('active')) {
            a.style.maxHeight = a.scrollHeight + "px";
            a.style.paddingTop = "15px";
        } else {
            a.style.maxHeight = null;
            a.style.paddingTop = "0";
        }
    }));
}