// Lê, no servidor, o nome e o artista da faixa a partir do link
export default async req => {
  const dec = s => (s||'').replace(/&#x27;|&#39;/g,"'").replace(/&quot;/g,'"').replace(/&amp;/g,'&');
  try{
    const u = new URL(new URL(req.url).searchParams.get('url'));
    if(u.hostname==='open.spotify.com'){
      const id = u.pathname.match(/track\/(\w+)/)[1];
      const html = await (await fetch('https://open.spotify.com/track/'+id,{headers:{'user-agent':'Twitterbot/1.0'}})).text();
      const meta = p => dec(html.match(new RegExp('property="og:'+p+'" content="([^"]*)"'))?.[1]);
      const titulo = meta('title'), artista = meta('description').split(' · ')[0].split(',')[0];
      if(titulo && artista) return Response.json({titulo,artista});
    }else if(['youtu.be','youtube.com','www.youtube.com','m.youtube.com','music.youtube.com'].includes(u.hostname)){
      const d = await (await fetch('https://www.youtube.com/oembed?format=json&url='+encodeURIComponent(u.href))).json();
      const limpo = d.title.replace(/\(.*?\)|\[.*?\]|\|.*$/g,'').trim();
      const p = limpo.split(/\s[-–—]\s/);
      if(/ - Topic$/.test(d.author_name)) return Response.json({titulo:limpo,artista:d.author_name.replace(/ - Topic$/,'')});
      if(p.length>1) return Response.json({titulo:p[1],artista:p[0]});
    }
  }catch{}
  return Response.json({erro:true},{status:422});
};
export const config = { path: '/api/ler' };
