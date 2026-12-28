// Only loaded by How Long Can You Look Away? Keep the text complete without scripting.
(() => {
  const anchor = document.querySelector('.essay-body #which-field');
  if (!anchor) return;
  const box = document.createElement('figure');
  box.className = 'morning';
  box.setAttribute('aria-labelledby', 'morning-caption');
  box.innerHTML = `
    <figcaption id="morning-caption">What if I don’t reply?</figcaption>
    <p class="how">Compare the two plans that ask about 20. Switch the reply off, or move the deadline up an hour. Stripes mark late deliveries.</p>
    <div class="choices">
      <label>Morning plan<select id="plan">
        <option value="optional">Four halves · ask about 20</option>
        <option value="rely">0, 1 · ask about 20</option>
        <option value="ask">0, 1 · ask about 24, 27, 30</option>
        <option value="half">Six halves · no question</option>
        <option value="P">Binary · start with 1 and 2</option>
        <option value="R">Circle · start with 0 and 1</option>
      </select></label>
      <label><span id="what">At eleven</span><select id="choice"></select></label>
      <label>Deadline<select id="due"><option value="17">Hour 17</option><option value="16">Hour 16</option></select></label>
    </div>
    <div aria-live="polite" aria-atomic="true">
      <p class="result"></p><div class="bars"></div>
      <p class="details"></p><p class="average"></p>
    </div>`;
  const el = selector => box.querySelector(selector);
  const plan = el('#plan'), choice = el('#choice'), due = el('#due');
  const squares = new Set(Array.from({length: 30}, (_, k) => (k+1)**2 % 31));
  function helps(a, i, binary) {
    if (!binary) return squares.has((i + 31 - a) % 31);
    return ((a & i).toString(2).match(/1/g) || []).length % 2 === 0;
  }

  function render() {
    const p = plan.value, binary = p === 'P', fixed = binary || p === 'R';
    const split = p === 'optional' || p === 'half', reply = choice.value === 'answer';
    const hist = new Map(), missed = [];
    let total = 0, triple = 0;
    for (let j = 0; j < 31; j++) {
      const i = j + Number(binary);
      const yes = reply && (p === 'ask' ? [24, 27, 30].includes(i) : helps(20, i, false));
      // A repeated label in the half-hour representation finishes one whole job.
      const jobs = split ? [0,1,2,5, ...(yes ? [20,20] : [3,22])] :
        [binary ? 1 : 0, binary ? 2 : 1, fixed ? Number(choice.value) : (yes ? 20 : 3)];
      const useful = jobs.filter(a => helps(a, i, binary)).length / (split ? 2 : 1);
      if (useful === 3) triple++;
      const f = 18 - useful;
      total += f;
      hist.set(f, (hist.get(f) || 0) + 1);
      if (f > Number(due.value)) missed.push(i);
    }
    el('.result').textContent = (31 - missed.length) + ' of 31 on time · ' + (missed.length ? 'no guarantee' : 'all requests covered');
    let bars = '<div class="key"><span>Hour</span><span>Requests finished</span><span>Count</span></div>';
    for (let f = 15; f <= 18; f += split ? 0.5 : 1) {
      const n = hist.get(f) || 0, late = f > Number(due.value) && n > 0;
      bars += '<div class="' + (late ? 'late' : 'on-time') + '"><span>' + f +
        '</span><span aria-hidden="true"><i style="width:' + (100*n/31) + '%"></i></span><span>' +
        n + (late ? ' late' : '') + '</span></div>';
    }
    el('.bars').innerHTML = bars;
    let explanation;
    if (fixed) explanation = 'All three calculations help ' + triple + ' requests.';
    else if (split) explanation = reply ?
      'Start with halves of 0, 1, 2 and 5. On yes, do 20. Otherwise take halves of 3 and 22.' :
      'Half an hour each on 0, 1, 2, 5, 3 and 22.';
    else explanation = reply ?
      'Finish 0 and 1. Do 20 ' + (p === 'ask' ? 'for 24, 27 or 30' : 'if the sum uses it') + ' and 3 otherwise.' :
      'Without a reply, finish 0, 1 and 3. This is one possible fallback.';
    el('.details').textContent = explanation;
    el('.average').textContent = 'Mean finish at hour ' + (total / 31).toFixed(3) + ' (' + total +
      '/31). ' + (missed.length ? 'Late requests are ' + missed.join(', ') + '.' :
      'The last answer arrives at hour ' + Math.max(...hist.keys()) + '.');
  }

  function configure() {
    const p = plan.value, fixed = p === 'P' || p === 'R', silence = choice.value === 'silent';
    el('#what').textContent = fixed ? 'Third job' : 'At eleven';
    choice.replaceChildren();
    choice.disabled = p === 'half';
    if (fixed) {
      const start = p === 'P' ? 3 : 2;
      for (let k = start; k < start+29; k++) choice.add(new Option(k, k));
      choice.value = '3';
    } else {
      if (!choice.disabled) choice.add(new Option('Reply', 'answer'));
      choice.add(new Option('Silence', 'silent'));
      if (silence) choice.value = 'silent';
    }
    render();
  }
  plan.addEventListener('change', configure);
  choice.addEventListener('change', render);
  due.addEventListener('change', render);
  configure();
  const section = document.querySelector('.essay-body #can-a-correct-answer-make-me-late');
  (section || anchor).before(box);
  if (!section) return;

  // Compute the two outcomes from the schedules, without a stored table of outcomes.
  const schedules = [
    {first:[0,1,2,10], yes:29, no:[6,30]},
    {first:[0,1,2,12], yes:14, no:[17,25], silent:[5,22]},
    {first:[0,1,2,6], yes:17, no:[3,22], silent:[3,22]}
  ];
  const test = document.createElement('figure');
  test.className = 'morning individual';
  test.setAttribute('aria-labelledby', 'sum-caption');
  test.innerHTML = `
    <figcaption id="sum-caption">Should I answer?</figcaption>
    <p class="how">Try sums 7, 9 and 10. Then change the promise the worker has made.</p>
    <div class="choices">
      <label>Plan<select id="promise">
        <option value="0">Reply required</option>
        <option value="1" selected>Safe in silence</option>
        <option value="2">Never slower with a reply</option>
      </select></label>
      <label>My sum<select id="request"></select></label>
    </div>
    <div aria-live="polite" aria-atomic="true">
      <p class="question"></p><p class="result"></p>
      <p class="details"></p><p class="average"></p>
    </div>`;
  const get = s => test.querySelector(s);
  const promise = get('#promise'), request = get('#request');
  for (let i = 0; i < 31; i++) request.add(new Option(i, i));
  request.value = '7';
  function compare() {
    const {first,yes,no,silent} = schedules[Number(promise.value)];
    const outcomes = Array.from({length:31}, (_, i) => {
      const answer = helps(yes,i,false);
      const finish = end => 18 - first.concat(end).filter(j => helps(j,i,false)).length / 2;
      return {i, answer, reply:finish(answer ? [yes,yes] : no), quiet:silent && finish(silent)};
    });
    const {i,answer,reply,quiet} = outcomes[Number(request.value)];
    const early = outcomes.filter(x => x.reply <= 16).length;
    const total = outcomes.reduce((s,x) => s+x.reply,0);
    get('.question').textContent = 'Does sum ' + i + ' use ' + yes + '? ' + (answer ? 'Yes.' : 'No.');
    get('.result').textContent = 'With my reply, hour ' + reply +
      (silent ? '. In silence, hour ' + quiet + '.' : '. This plan requires a reply.');
    get('.details').textContent = early + ' of 31 arrive by hour 16 with replies. Mean finish at hour ' + total + '/31.';
    if (!silent) {
      get('.average').textContent = 'No single last hour can make this start safe for all 31 requests in silence.';
      return;
    }
    const slower = outcomes.filter(x => x.reply > x.quiet).map(x => x.i);
    const lost = outcomes.filter(x => x.quiet <= 16 && x.reply > 16).map(x => x.i);
    get('.average').textContent = outcomes.filter(x => x.quiet <= 16).length +
      ' arrive early in silence. ' + (slower.length ?
      'Replies delay sums ' + slower.join(', ') + '. Only sum ' + lost.join(', ') + ' misses the earlier deadline as a result.' :
      'No reply delays delivery.');
  }
  promise.addEventListener('change', compare);
  request.addEventListener('change', compare);
  compare();
  anchor.before(test);
})();
