function draw(c){
let g=c.getContext('2d'),s=27,r=()=> (s=s*16807%2147483647)/2147483647,b=(x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h))},n='#322365',p='#ed219e',l='#ffe6fa',v='#8467cd',a='#554199'
let sky=g.createLinearGradient(0,0,0,103)
;['#c7c6ff','#f6ccf7','#ffdfed','#ffb3df'].forEach((k,i)=>sky.addColorStop(i/3,k));b(0,0,380,112,sky)
for(let [x,y] of [[-8,16],[49,9],[164,30],[212,14],[330,21],[255,44],[362,40]]){
for(let i=0;i<40;i++){let h=Math.max(1,Math.round(10*Math.exp(-((i-17)**2)/55)+5*Math.exp(-((i-27)**2)/36)));b(x+i,y-h,1,h,'#fff2fb');b(x+i,y,1,1,'#f6defa')}b(x-5,y+3,18,1,l)}
for(let i=0;i<38;i++){let x=r()*380,y=r()*64;b(x,y,1,1,'white');if(i%4==0){b(x-1,y,3,1,'white');b(x,y-2,1,5,'white')}}
for(let j=0;j<3;j++)for(let x=0;x<380;x++){let y=78+j*10+Math.sin(x/14)*4+Math.cos(x/6)*2+r()*2-14*Math.min(1,Math.max(0,(x-176)/30));b(x,y,1,50,['#d59ee6','#b689dc','#9976d1'][j])}
function tree(x,y,h,k){b(x-1,y-h,2,h,k);for(let i=1;i<h*.9;i++){let w=Math.floor(i*.21*(.7+i%6/13));b(x-w,y-h+i,2*w+1,1,k)}}
for(let i=0;i<105;i++)tree(r()*380,100,7+r()*29,v)
function roof(x,y,w,h){for(let i=0;i<h;i++){b(x-i,y+i,w+2*i,1,n);b(x-i+2,y+i+1,w+2*i-4,1,i%4?a:v)}b(x-h,y+h,w+2*h,2,n);b(x-h,y+h+2,w+2*h,1,p)}
function hall(x,y,w,h){b(x,y,w,h,n);b(x+1,y+1,w-2,h-2,'#e781c7');b(x+2,y+1,w-7,h-2,'#ffd0e9');for(let j=5;j<h-5;j+=10){b(x,j+y-2,w,1,v);for(let i=4;i<w-4;i+=6){b(x+i,y+j,4,7,a);b(x+i+1,y+j+1,2,4,'#96ceff');b(x+i,y+j+3,4,1,v)}}}
hall(229,64,119,33);roof(234,54,109,10)
for(let x of [235,319]){hall(x,59,23,37);roof(x+8,46,7,12)}
hall(278,32,21,48);roof(287,17,3,15);b(288,5,1,14,n);b(289,5,9,6,p);b(298,6,5,6,p);b(290,6,6,1,'#ff89db')
for(let i=7;i>=0;i--){g.fillStyle=i>5?n:'#fff2f8';g.beginPath();g.arc(288,43,i,0,7);g.fill()}b(288,39,1,5,n);b(288,43,4,1,n)
hall(266,69,45,29);roof(286,48,5,21)
for(let i=0;i<14;i++)b(288-i,53+i,1+i*2,1,'#ffbae2')
b(286,60,5,5,a);b(282,77,13,18,n)
for(let x of [269,276,298,305]){b(x,73,4,21,'#fff1fb');b(x,73,1,21,'#fca2ce')}
for(let i=0;i<4;i++)b(266-i*2,94+i*2,45+i*4,2,i%2?v:l)
for(let x=0;x<380;x++)b(x,100-5*Math.sin(x/24),1,22,a)
for(let i=0;i<13;i++)b(276-i*2,99+i,25+i*4,1,i%3?'#f9addf':l)
function bloom(x,y,z){b(x-1,y-z,3,z,n);for(let i=0;i<65;i++){let t=r()*6.28,d=Math.sqrt(r())*z*.53,X=x+Math.cos(t)*d,Y=y-z+Math.sin(t)*d*.84;b(X,Y,5+r()*5,4+r()*4,Y>y-z+3?'#ae3bad':Y>y-z-4?'#f65ac2':'#ff9bd4')}}
for(let x of [205,220,351,372,190,16,31])tree(x,106,26+r()*42,a)
for(let x of [223,248,330,362,185,6])bloom(x,103,18+r()*13)
for(let x=0;x<380;x++){let y=104+Math.sin(x/10)*2+r()*4;if(x<255||x>320){b(x,y,1,14,n);if(r()<.22)b(x,y-1,2,2,'#ff7ecb')}}
}
