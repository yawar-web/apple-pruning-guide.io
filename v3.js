// More tab: install, about, contact.
let installEvent;addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e});
const show2=show;
show=p=>{show2(p);document.body.classList.toggle('home',p=='home');if(p!='more')return;
$('#main').insertAdjacentHTML('beforeend','<button id="inst" class="wide">📲 Install app</button><p id="how"></p><article><h2>About</h2><p>Made by Yawar Abbas Dar (यावर अब्बास डार)</p><p>Contact: <a href="mailto:yawarabbasdar78@gmail.com">yawarabbasdar78@gmail.com</a></p><!-- PHONE PLACEHOLDER --><p>Phone: <mark>[add your phone number]</mark></p></article>');
$('#inst').onclick=async()=>{if(installEvent){installEvent.prompt();installEvent=null}else $('#how').textContent=/iPhone|iPad/.test(navigator.userAgent)?'Tap Share, then Add to Home Screen.':'Open the browser menu and choose Install app or Add to Home screen. It may already be installed.'}};
// Let keyboard users open the big file buttons.
addEventListener('keydown',e=>{if((e.key=='Enter'||e.key==' ')&&e.target.matches?.('.big')){e.preventDefault();e.target.querySelector('input').click()}});
new MutationObserver(()=>document.querySelectorAll('.big:not([tabindex])').forEach(l=>l.tabIndex=0)).observe(document.body,{childList:true,subtree:true});
if(T)show(page);
