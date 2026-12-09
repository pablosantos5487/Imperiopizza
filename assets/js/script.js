// header shrink
  var hdr=document.getElementById('hdr');
  addEventListener('scroll',function(){hdr.classList.toggle('shrink',scrollY>60)},{passive:true});
  // reveal on scroll
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('on')})},{threshold:.12});
  document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
  // menu filter
  var btns=document.querySelectorAll('.fbtn'), items=document.querySelectorAll('.item');
  btns.forEach(function(b){b.addEventListener('click',function(){
    btns.forEach(function(x){x.classList.remove('active')}); b.classList.add('active');
    var f=b.dataset.f;
    items.forEach(function(i){i.classList.toggle('show', f==='all'||i.dataset.cat===f)});
  })});
  // builder -> WhatsApp
  document.getElementById('builder').addEventListener('submit',function(e){
    e.preventDefault();
    var g=function(id){return document.getElementById(id).value.trim()};
    var linhas=['Olá! Quero fazer um pedido:', 'Tamanho: '+g('tam'), 'Borda: '+g('borda')];
    ['s1','s2','s3'].forEach(function(id,i){var v=g(id); if(v) linhas.push('Sabor '+(i+1)+': '+v)});
    if(g('obs')) linhas.push('Observações: '+g('obs'));
    if(g('nome')) linhas.push('Nome: '+g('nome'));
    if(g('end')) linhas.push('Endereço: '+g('end'));
    open('https://wa.me/5551995526980?text='+encodeURIComponent(linhas.join('\n')),'_blank');
  });
