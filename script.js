document.addEventListener('DOMContentLoaded', () => {
  const welcome = document.getElementById('welcome');
  const experience = document.getElementById('experience');
  const openBtn = document.getElementById('openBtn');

  openBtn.addEventListener('click', () => {
    welcome.classList.add('leave');
    window.setTimeout(() => {
      welcome.classList.add('hidden');
      experience.classList.remove('hidden');
      experience.classList.add('arrive');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 420);
  });

  const navButtons = [...document.querySelectorAll('.nav-btn')];
  const sections = [...document.querySelectorAll('.content-section')];
  navButtons.forEach(button => button.addEventListener('click', () => {
    navButtons.forEach(item => item.classList.toggle('active', item === button));
    sections.forEach(section => section.classList.toggle('active', section.id === button.dataset.target));
  }));

  const moodReplies = {
    sleepy: 'Official diagnosis: sleepy potato. Prescription: a comfy spot, a little rest, and absolutely no unnecessary responsibilities for a while. 🥔',
    chaos: 'A familiar condition. Please proceed with caution, keep snacks nearby, and do not operate heavy machinery while being this chaotic. 🌀',
    happy: 'Look at you go! Please keep at least 5% of this sunshine for tomorrow. The world could use it. ☀️',
    meh: 'That is a valid mood. No need to turn every day into a big achievement. Existing is enough for today. ☁️'
  };
  document.querySelectorAll('.mood-card').forEach(card => card.addEventListener('click', () => {
    document.querySelectorAll('.mood-card').forEach(item => item.classList.toggle('selected', item === card));
    document.getElementById('moodResponse').textContent = moodReplies[card.dataset.mood];
  }));

  const compliments = [
    'You have a pretty memorable way of being yourself. Keep that.',
    'You deserve good things, even on the days you forget that.',
    'Somehow, you make an ordinary conversation a little less ordinary.',
    'Your existence is not an inconvenience. In case nobody reminded you lately.',
    'You are allowed to take up space, have feelings, and be a work in progress.',
    'You seem pretty cool. Please remain humble about this information.'
  ];
  let lastCompliment = -1;
  document.getElementById('complimentBtn').addEventListener('click', () => {
    let next;
    do { next = Math.floor(Math.random() * compliments.length); } while (next === lastCompliment);
    lastCompliment = next;
    const target = document.getElementById('complimentText');
    target.classList.remove('pop');
    void target.offsetWidth;
    target.textContent = compliments[next];
    target.classList.add('pop');
  });

  document.querySelectorAll('.note-card').forEach(card => card.addEventListener('click', () => {
    document.querySelectorAll('.note-card').forEach(item => item.classList.toggle('selected', item === card));
    document.getElementById('noteReveal').textContent = card.dataset.note;
  }));

  document.getElementById('restartBtn').addEventListener('click', () => {
    sections.forEach(section => section.classList.toggle('active', section.id === 'play'));
    navButtons.forEach(button => button.classList.toggle('active', button.dataset.target === 'play'));
    document.querySelector('.experience').scrollIntoView({ behavior: 'smooth' });
  });
});
