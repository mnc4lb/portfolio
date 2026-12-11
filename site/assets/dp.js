/* Test : 3 mises en page de « Du design produit au design industriel » — ?dp=1|2|3 */
(function(){var h=document.documentElement,q=(location.search.match(/[?&]dp=(\d)/)||[])[1]||sessionStorage.getItem('dp')||'1';sessionStorage.setItem('dp',q);h.setAttribute('data-dp',q);
var N={1:'Diptyque',2:'Objet',3:'Croquis → objet'},d=document.createElement('div');d.className='ve-sw dp-sw';
d.innerHTML='Section design'+Object.keys(N).map(function(k){return '<a href="?dp='+k+'#design-produit"'+(k==q?' aria-current="true"':'')+'>'+k+' · '+N[k]+'</a>'}).join('');document.body.appendChild(d)})();
