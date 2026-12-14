(function () {
    const params = new URLSearchParams(window.location.search);
    const videoId = resolveID(params.get('v'));
    const playerEl = document.getElementById('player');
    const errorEl = document.getElementById('error');
  
    if (!videoId) {
      errorEl.hidden = false;
      playerEl.hidden = true;
      return;
    }

  
    const embedQuery = new URLSearchParams({
      playsinline: '1',
      rel: '0'
    });
  
    const iframe = document.createElement('iframe');
    iframe.src = 'https://www.youtube.com/embed/' + encodeURIComponent(videoId) + '?' + embedQuery.toString();
    iframe.title = 'vplayer';
    iframe.allow = 'encrypted-media; picture-in-picture; fullscreen';
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
  
    playerEl.appendChild(iframe);
    })();


function resolveID(id)
{
    switch (id) 
    {
        case 'messi': return '_QOZq4OLYhA';
        case 'mesi': return '_QOZq4OLYhA';
        case ':3': return 'Rn5u2-wgKtk';
        case ':4': return 'Rn5u2-wgKtk';

        case 'israel:3': return 'jai6aW6cVU4';
        
        default: return id;
    }
}
