// One line-icon style for all cards and the bottom bar, plus the weather card on Home.
const svg=d=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const ICONS={apple:'M6 6l12 12M18 6L6 18M4 4a2 2 0 103 3 2 2 0 00-3-3M4 20a2 2 0 103-3 2 2 0 00-3 3',veg:'M12 21V10M12 14C6 14 4 10 4 6c5 0 8 3 8 8M12 11c0-5 3-8 8-8 0 5-3 8-8 8',products:'M9 3h6v4H9zM8 7h8l1 3v11H7V10zM7 13h10',calendar:'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4',spray:'M8 10h6v11H8zM10 10V5h5M18 4h.1M20 6h.1M18 8h.1',calculator:'M5 3h14v18H5zM8 7h8M8 12h.1M12 12h.1M16 12h.1M8 17h.1M12 17h.1M16 17h.1',camera:'M3 7h4l2-3h6l2 3h4v13H3zM12 17a4 4 0 100-8 4 4 0 000 8',chat:'M4 4h16v13H9l-5 4zM8 9h8M8 12h5',updates:'M20 11a8 8 0 00-14-4L4 9M4 4v5h5M4 13a8 8 0 0014 4l2-2M20 20v-5h-5',settings:'M4 7h10M18 7h2M4 17h4M12 17h8M16 5v4M10 15v4',home:'M3 11l9-8 9 8M5 10v11h14V10',lessons:'M3 5c4-2 7-1 9 1 2-2 5-3 9-1v14c-4-2-7-1-9 1-2-2-5-3-9-1zM12 6v14',more:'M4 6h16M4 12h16M4 18h16'};
const show7=show;
show=p=>{show7(p);const M=$('#main');
 M.querySelectorAll('.grid [data-to], .grid>[data-to]').forEach(d=>{const s=d.querySelector('.go span');if(s)s.innerHTML=svg(ICONS[d.dataset.to])});
 ['home','lessons','camera','calendar','more'].forEach((k,i)=>{const s=$('#nav').children[i]?.querySelector('span');if(s)s.innerHTML=svg(ICONS[k])});
 if(p=='home')$('#q').after(weatherCard())};
if(T)show(page);
