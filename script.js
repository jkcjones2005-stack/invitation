document.addEventListener('DOMContentLoaded', function(){
  var proceedBtn = document.getElementById('proceed');
  var nameInput = document.getElementById('name');

  if(proceedBtn){
    proceedBtn.addEventListener('click', function(){
      var name = (nameInput.value || '').trim();
      if(!name){
        alert('Please enter your name.');
        nameInput.focus();
        return;
      }
      sessionStorage.setItem('valentineName', name);
      window.location.href = 'dashboard.html';
    });
    return;
  }

  // Dashboard page logic
  var photoEl = document.getElementById('photo');
  var dashMessage = document.getElementById('dashMessage');
  var yesBtn = document.getElementById('yesBtn');
  var noBtn = document.getElementById('noBtn');

  var stored = sessionStorage.getItem('valentineName') || '';
  if(dashMessage){
    dashMessage.textContent = 'Will you be my valentine, ' + stored + '?';
  }
  if(photoEl){
    photoEl.src = 'f3fdc8a41f3dc082977ce9c57cd0dde6.jpg';
    photoEl.alt = 'Valentine photo';
  }

  if(yesBtn){
    yesBtn.addEventListener('click', function(){
      // save response, show confetti, then navigate
      saveResponse(stored, 'yes');
      createConfetti();
      // keep a short delay so user sees confetti
      setTimeout(function(){
        sessionStorage.setItem('valentineResponse','yes');
        window.location.href = 'thanks.html';
      }, 1000);
    });
  }
  if(noBtn){
    // Toggle the direction of the NO button on each click and hide after 5 clicks.
    var actions = document.querySelector('.actions');
    var noToggle = false;
    var noClickCount = 0;
    noBtn.addEventListener('click', function(e){
      e.preventDefault();
      noClickCount += 1;
      // switch side each click
      noToggle = !noToggle;
      if(actions){
        actions.classList.toggle('reversed', noToggle);
      }
      // brief feedback
      noBtn.style.transform = 'scale(1.06)';
      setTimeout(function(){ noBtn.style.transform = ''; }, 160);

      // record the no-click as a response
      saveResponse(stored, 'no');
      // after 5 clicks, vanish the NO button
      if(noClickCount >= 5){
        noBtn.classList.add('vanished');
        // remove from layout after animation completes
        setTimeout(function(){ try{ noBtn.style.display = 'none'; }catch(e){} }, 220);
      }
    });
  }
  
  // --- helpers: response logging and confetti ---
  function saveResponse(name, response){
    try{
      var key = 'valentineResponses';
      var arr = JSON.parse(localStorage.getItem(key) || '[]');
      arr.push({name: name || '', response: response, time: new Date().toISOString()});
      localStorage.setItem(key, JSON.stringify(arr));
    }catch(e){ console.error('saveResponse', e); }
  }

  // Simple confetti/hearts animation (canvas)
  function createConfetti(){
    var canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.left = 0;
    canvas.style.top = 0;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    document.body.appendChild(canvas);
    var ctx = canvas.getContext('2d');
    var particles = [];
    var colours = ['#ff6b8a','#ffd1e6','#ff8fb1','#d6336c'];
    function rand(min, max){ return Math.random()*(max-min)+min; }
    for(var i=0;i<80;i++){
      particles.push({x:rand(0,canvas.width), y:rand(-canvas.height,0), vx:rand(-0.8,0.8), vy:rand(1,3), size:rand(8,18), col:colours[Math.floor(rand(0,colours.length))], rot:rand(0,Math.PI*2)});
    }
    var timeLimit = 1200; var start = performance.now();
    function draw(now){
      var dt = now - start;
      ctx.clearRect(0,0,canvas.width,canvas.height);
      for(var i=0;i<particles.length;i++){
        var p = particles[i];
        p.x += p.vx; p.y += p.vy; p.rot += 0.05;
        // draw heart-ish shape
        ctx.save();
        ctx.translate(p.x,p.y);
        ctx.rotate(Math.sin(p.rot)*0.3);
        ctx.fillStyle = p.col;
        ctx.beginPath();
        ctx.moveTo(0, -p.size/2);
        ctx.bezierCurveTo(p.size/2, -p.size, p.size, -p.size/4, 0, p.size);
        ctx.bezierCurveTo(-p.size, -p.size/4, -p.size/2, -p.size, 0, -p.size/2);
        ctx.fill();
        ctx.restore();
      }
      if(now - start < timeLimit){
        requestAnimationFrame(draw);
      }else{
        // fade out then remove
        canvas.style.transition = 'opacity 400ms ease';
        canvas.style.opacity = '0';
        setTimeout(function(){ try{ document.body.removeChild(canvas); }catch(e){} }, 420);
      }
    }
    requestAnimationFrame(draw);
  }
});

