const screens=document.querySelectorAll('.screen');
const navButtons=document.querySelectorAll('.nav-btn');

function showScreen(name){
  screens.forEach(s=>s.classList.toggle('active',s.id===name));
  navButtons.forEach(b=>b.classList.toggle('active',b.dataset.screen===name));
  window.scrollTo({top:0,behavior:'smooth'});
}
navButtons.forEach(b=>b.addEventListener('click',()=>showScreen(b.dataset.screen)));
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>showScreen(b.dataset.go)));
document.querySelectorAll('.brand[data-screen]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();showScreen(b.dataset.screen)}));

// Profile picture selector
let selectedAvatar='🌷';
document.querySelectorAll('.avatar-choice').forEach(button=>{
  button.addEventListener('click',()=>{
    document.querySelectorAll('.avatar-choice').forEach(b=>b.classList.remove('selected'));
    button.classList.add('selected');
    selectedAvatar=button.dataset.avatar;
    document.getElementById('profileInitial').textContent=selectedAvatar;
    document.getElementById('avatarMessage').textContent='Your selected avatar: '+selectedAvatar;
  });
});

// Three interactive stories
const stories={
  1:{
    number:'STORY 01 · GENDER STEREOTYPES',
    title:'Meet Sam.',
    avatar:'S',
    intro:'Sam loves competitive gaming and wants to join an online gaming community. Someone comments, “Gaming is for boys. Are you sure you belong here?”',
    stickers:'🎮 ☆ 🕹️',
    question:'How should Sam respond?',
    choices:[
      ['speak','♡','Respond confidently and remind them that gaming is for everyone.'],
      ['ignore','☁','Ignore the comment and continue enjoying the game.'],
      ['leave','↩','Leave the space because it no longer feels welcoming.']
    ],
    outcomes:{
      speak:'Speaking up: Sam challenges the stereotype and makes space for other women and girls who enjoy gaming. Calling out bias can help, but Sam should not have to educate everyone or tolerate harassment.',
      ignore:'Protecting their energy: Sam chooses not to spend time arguing with a stranger. Ignoring a comment can be a valid boundary, especially when engagement feels unsafe.',
      leave:'Choosing safety: Sam leaves an uncomfortable space. Belonging should not require enduring disrespect. Platforms and communities also have a responsibility to address exclusion.'
    }
  },
  2:{
    number:'STORY 02 · BEAUTY STANDARDS',
    title:'Meet Mia.',
    avatar:'M',
    intro:'Mia posts a photo without filters. A few people comment that she should change her appearance to look more “presentable.” She starts questioning whether her natural photo is good enough.',
    stickers:'📸 ♡ ✿',
    question:'What could Mia do next?',
    choices:[
      ['keep','♡','Keep the photo up and define beauty for herself.'],
      ['limit','⚙','Adjust who can comment or view the post.'],
      ['delete','☁','Take the photo down because she needs a break.']
    ],
    outcomes:{
      keep:'Self-acceptance: Mia refuses to let unsolicited opinions define her appearance. Her choice challenges narrow beauty standards, while recognizing that online criticism can still be hurtful.',
      limit:'Setting boundaries: Mia uses privacy and comment controls to shape her online experience. Digital participation should include control over visibility and interaction.',
      delete:'Taking a break: Mia removes the post to care for herself. Choosing not to be visible is also valid; empowerment should never become pressure to share.'
    }
  },
  3:{
    number:'STORY 03 · DIGITAL SELF-EXPRESSION',
    title:'Meet Alex.',
    avatar:'A',
    intro:'Alex loves fashion, technology, and digital art. She creates a post combining all three, but worries that people might judge her for not fitting the image they expect from her.',
    stickers:'🎨 💻 ♡',
    question:'What should Alex do with the post?',
    choices:[
      ['share','✧','Share it proudly, in her own way.'],
      ['edit','✎','Change it to match what others expect.'],
      ['private','☁','Save it privately until she feels comfortable.']
    ],
    outcomes:{
      share:'Choosing visibility: Alex shares her interests without limiting herself to traditional expectations. Her post shows that identity can be complex and self-defined.',
      edit:'Negotiating expectations: Alex changes the post to avoid criticism. This reflects how social pressure can shape online identity and influence what people feel safe expressing.',
      private:'Choosing privacy: Alex keeps the post for herself for now. Self-expression does not require constant public visibility; she gets to decide when and how to share.'
    }
  }
};
let currentStory=null;
let currentStoryChoice=null;

function openStory(id){
  currentStory=stories[id];
  currentStoryChoice=null;
  document.querySelector('.story-list').hidden=true;
  document.getElementById('storyPlayer').hidden=false;
  document.getElementById('storyNumber').textContent=currentStory.number;
  document.getElementById('storyTitle').textContent=currentStory.title;
  document.getElementById('storyAvatar').textContent=currentStory.avatar;
  document.getElementById('storyIntro').textContent=currentStory.intro;
  document.getElementById('storyStickers').textContent=currentStory.stickers;
  document.getElementById('storyQuestion').textContent=currentStory.question;
  document.getElementById('storyOutcome').classList.remove('show');
  document.getElementById('storyOutcome').textContent='';
  const choices=document.getElementById('storyChoices');
  choices.replaceChildren();
  currentStory.choices.forEach(([value,icon,label])=>{
    const item=document.createElement('label');
    const radio=document.createElement('input');
    radio.type='radio';radio.name='storyChoice';radio.value=value;
    radio.addEventListener('change',()=>{currentStoryChoice=value;});
    const symbol=document.createElement('span');symbol.textContent=icon;
    item.append(radio,symbol,document.createTextNode(label));
    choices.append(item);
  });
  document.getElementById('storySubmit').textContent='Explore the choice ↗';
}
document.querySelectorAll('[data-open-story]').forEach(button=>{
  button.addEventListener('click',()=>openStory(button.dataset.openStory));
});
document.getElementById('backToStories').addEventListener('click',()=>{
  document.querySelector('.story-list').hidden=false;
  document.getElementById('storyPlayer').hidden=true;
  currentStory=null;currentStoryChoice=null;
});
document.getElementById('storySubmit').addEventListener('click',()=>{
  const box=document.getElementById('storyOutcome');
  if(!currentStoryChoice){
    box.textContent='Choose an option first to explore this story.';
  }else{
    box.textContent=currentStory.outcomes[currentStoryChoice]+' Reflection: There is no single correct way to respond. Your comfort, safety, and freedom to choose matter.';
  }
  box.classList.add('show');
});

// Sticker corner
document.querySelectorAll('.sticker-choice').forEach(button=>{
  button.addEventListener('click',()=>{
    document.querySelectorAll('.sticker-choice').forEach(b=>b.classList.remove('selected'));
    button.classList.add('selected');
    document.getElementById('chosenSticker').textContent=button.dataset.sticker;
    document.getElementById('stickerMessage').textContent='Your sticker choice has been added to your expression board.';
  });
});

// Profile editor
document.getElementById('profileForm').addEventListener('submit',e=>{
  e.preventDefault();
  const name=document.getElementById('displayName').value.trim()||'Your name';
  const bio=document.getElementById('profileBio').value.trim()||'Write a little something about yourself.';
  const pronouns=document.getElementById('profilePronouns').value.trim();
  document.getElementById('profileDisplayName').textContent=name+(pronouns?' · '+pronouns:'');
  document.getElementById('profileBioDisplay').textContent=bio;
  document.getElementById('profileMessage').textContent='Your profile preview has been updated in this demo.';
});

// Community encouragement wall (local demo only)
document.getElementById('encourageForm').addEventListener('submit',e=>{
  e.preventDefault();
  const name=document.getElementById('encourageName').value.trim()||'a fellow user';
  const message=document.getElementById('encourageMessage').value.trim();
  if(!message)return;
  const card=document.createElement('article');card.className='community-note';
  const label=document.createElement('span');label.textContent='✿ COMMUNITY ENCOURAGEMENT';
  const p=document.createElement('p');p.textContent=message;
  const small=document.createElement('small');small.textContent='— '+name;
  card.append(label,p,small);
  document.getElementById('communityWall').prepend(card);
  document.getElementById('encourageMessage').value='';
  document.getElementById('encourageName').value='';
});

// Settings controls
document.getElementById('readingToggle').addEventListener('change',e=>document.body.classList.toggle('reading-mode',e.target.checked));
document.getElementById('privacyToggle').addEventListener('change',e=>{
  const note=document.querySelector('.note-card small');
  note.textContent=e.target.checked?'Digital identity · Boundaries · Self-expression':'Sharing is always your choice.';
});
document.getElementById('reminderToggle').addEventListener('change',e=>{
  document.querySelector('.note-card span').textContent=e.target.checked?"Today's reminder":'A NOTE FOR YOU';
});
document.getElementById('resetDemo').addEventListener('click',()=>{
  document.getElementById('privacyToggle').checked=true;
  document.getElementById('reminderToggle').checked=true;
  document.getElementById('readingToggle').checked=false;
  document.body.classList.remove('reading-mode');
  document.querySelector('.note-card span').textContent="Today's reminder";
  document.querySelector('.note-card small').textContent='Digital identity · Boundaries · Self-expression';
});
