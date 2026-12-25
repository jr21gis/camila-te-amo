// Consulta o MusicBrainz pelo servidor, com identificação (o serviço exige)
export default async req => {
  const q = new URL(req.url).searchParams.get('query') || '';
  const r = await fetch('https://musicbrainz.org/ws/2/recording?fmt=json&limit=25&query='+encodeURIComponent(q),
    {headers:{'user-agent':'CamilaTeAmo/1.0 (https://github.com/jr21gis/camila-te-amo)'}});
  return new Response(await r.text(),{status:r.status,headers:{'content-type':'application/json'}});
};
export const config = { path: '/api/mb' };
