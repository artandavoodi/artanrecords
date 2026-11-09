export async function bindNotFound(){
 if(!document.body.classList.contains('page-404'))return;
 const back=document.querySelector('[data-404-back-button]');
 if(back&&!back.dataset.notFoundBound){back.dataset.notFoundBound='true';back.addEventListener('click',()=>{if(history.length>1)history.back();else location.assign('/');});}
 if(document.querySelector('[data-404-hero-shader-fragment]'))return;
 const response=await fetch('/assets/fragments/layers/website/system/404-hero-shader.html');if(!response.ok)return;
 const mount=document.createElement('div');mount.dataset['404ShaderMount']='';mount.innerHTML=await response.text();
 mount.querySelectorAll('script').forEach(script=>script.remove());document.body.prepend(mount);
 const script=document.createElement('script');script.src='/assets/js/layers/website/ui/effects/404-hero-shader.js';document.body.append(script);
}
export async function showNotFound(){
 const response=await fetch('/404.html');if(!response.ok)return;
 const document404=new DOMParser().parseFromString(await response.text(),'text/html'),main=document.querySelector('main');
 const replacement=document404.querySelector('main');if(!main||!replacement)return;
 main.replaceWith(replacement);document.body.classList.add('page-404');
 for(const chrome of document.querySelectorAll('[data-fragment=navigation],[data-fragment=footer]'))chrome.hidden=true;
 document.title=document404.title;document.querySelector('meta[name=robots]')?.setAttribute('content','noindex,follow');
 document.querySelector('link[rel=canonical]')?.setAttribute('href',location.origin+location.pathname);
 await bindNotFound();
}
export async function routeArtistRequest(){
 if(!document.querySelector('main[data-fragment=not-found]'))return;
 const legacy=location.pathname.match(/^\/artists\/([a-z0-9][a-z0-9.-]{1,60})\/?$/);
 if(legacy){
  const config=await fetch('/assets/data/artists/platform.json').then(response=>response.json());
  const username=config.routes?.[legacy[1]]||legacy[1];
  if(!/^[a-z0-9][a-z0-9.]{1,30}[a-z0-9]$/.test(username)||username.includes('..'))return;
  const endpoint=new URL('/rest/v1/studio_artist_pages',config.backend);endpoint.searchParams.set('select','username');endpoint.searchParams.set('username','eq.'+username);
  const response=await fetch(endpoint,{headers:{apikey:config.publishableKey},credentials:'omit',cache:'no-store'});
  if(response.ok&&(await response.json()).some(record=>record.username===username))location.replace('/'+username+'/');
  return;
 }
 const match=location.pathname.match(/^\/([a-z0-9][a-z0-9.]{1,30}[a-z0-9])(?:\/([a-z0-9]+(?:-[a-z0-9]+)*))?\/?$/);
 if(!match||match[1].includes('..'))return;
 const response=await fetch('/assets/data/artists/reserved-routes.json');if(!response.ok|| (await response.json()).includes(match[1]))return;
 let template=match[2]?await fetch('/'+match[1]+'/'):null;if(!template?.ok)template=await fetch('/artists/profile/');if(!template.ok)return;
 let parsed=new DOMParser().parseFromString(await template.text(),'text/html');
 if(!parsed.querySelector('[data-public-artist]')){
  template=await fetch('/artists/profile/');if(!template.ok)return;
  parsed=new DOMParser().parseFromString(await template.text(),'text/html');
 }
 const main=parsed.querySelector('main'),artist=main?.querySelector('[data-public-artist]');if(!artist)return;
 artist.dataset.artistUsername=match[1];if(match[2])artist.dataset.artistSubpage=match[2];main.dataset.fragment='artist';
 main.inert=true;document.querySelector('main').replaceWith(main);document.body.classList.remove('page-404');
 const navigation=document.querySelector('[data-fragment=navigation]');navigation.hidden=false;navigation.querySelector('.label-home-actions')?.remove();
}
