const copy = {
  en: ['Prompt builder','Format','Slide deck','30-second storyboard','Audience','Objective','Source or reference IDs and roles (one per line)','Build JSON','Download JSON','Output JSON','Unicode preview','Text or name','Plain NFC','Light glitch','Strong glitch','Draft rebuilt.','Enter non-blank audience and objective.'],
  ja: ['プロンプト作成','形式','スライド','30秒の絵コンテ','対象者','目的','資料・参照素材のIDと役割（1行に1件）','JSONを作成','JSONを保存','出力JSON','Unicodeプレビュー','文字・名前','通常（NFC）','弱いグリッチ','強いグリッチ','下書きを更新しました。','対象者と目的を入力してください。'],
  ko: ['프롬프트 작성','형식','슬라이드','30초 스토리보드','대상','목표','자료·참조 ID 및 역할 (줄당 하나)','JSON 만들기','JSON 다운로드','출력 JSON','유니코드 미리보기','텍스트 또는 이름','일반 (NFC)','약한 글리치','강한 글리치','초안을 갱신했습니다.','대상과 목표를 입력하세요.'],
};

export function buildPrompt(type, audience, objective, referenceLines) {
  if (!audience.trim() || !objective.trim()) throw new Error('Missing audience or objective');
  const base = {type, audience: audience.trim(), objective: objective.trim(), references: referenceLines.split(/\r?\n/u).map(line => line.trim()).filter(Boolean)};
  if (type === 'slides') return {...base, slides: [
    {title:'Decision', layout:'title', evidence:'Link the decision to a source ID and page.', notes:'Explain what the audience should decide.'},
    {title:'Evidence', layout:'comparison', evidence:'Compare like-for-like values and label the units; mark missing data.', notes:'Separate observed results from assumptions.'},
    {title:'Next action', layout:'takeaway', evidence:'Reference the constraint that drives the recommendation.', notes:'Name the owner and deadline, or label them TBD.'},
  ]};
  if (type === 'storyboard') return {...base, duration:30, shots:[
    {start:0,end:6,action:'Establish the subject and setting.',camera:'Locked wide frame',lighting:'Warm side key from camera left; cool shadow',audio:'Room tone'},
    {start:6,end:21,action:'Show one process with the same subject and location.',camera:'Slow push in, on the same axis',lighting:'Same key direction and shadow color',audio:'A single synced action cue over room tone'},
    {start:21,end:30,action:'Hold on the result without changing styling.',camera:'Locked detail frame',lighting:'Keep the warm key; preserve readable shadow detail',audio:'Return to room tone and fade'},
  ]};
  throw new Error('Unknown format');
}

export function previewText(value, intensity) {
  const plain = value.normalize('NFC');
  const graphemes = Array.from(new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(plain), item => item.segment);
  return {plain, styled:graphemes.map(part => /^[A-Za-z0-9]$/u.test(part) ? part + (intensity === 'strong' ? '\u0305\u0332' : intensity === 'light' ? '\u0332' : '') : part).join('')};
}

if (typeof document !== 'undefined') {
  const [heading,format,slides,video,audience,objective,references,build,download,output,preview,text,plain,light,strong,ready,missing] = copy[document.documentElement.lang] ?? copy.en;
  const root = document.querySelector('#utilities');
  root.innerHTML = `<section><h2>${heading}</h2><form id="prompt"><label>${format}<select name="type"><option value="slides">${slides}</option><option value="storyboard">${video}</option></select></label><label>${audience}<input name="audience" required maxlength="300"></label><label>${objective}<textarea name="objective" required maxlength="2000"></textarea></label><label>${references}<textarea name="references" maxlength="3000"></textarea></label><button>${build}</button><button id="download" type="button" disabled>${download}</button><output id="status" aria-live="polite"></output><label>${output}<textarea id="result" readonly spellcheck="false"></textarea></label></form></section><section><h2>${preview}</h2><label>${text}<input id="text" maxlength="160" dir="auto"></label><label>${format}<select id="intensity"><option value="plain">${plain}</option><option value="light">${light}</option><option value="strong">${strong}</option></select></label><p>${plain}</p><output class="preview" id="plain" dir="auto"></output><p>${preview}</p><output class="preview" id="styled" dir="auto"></output></section>`;
  const control = id => document.getElementById(id);
  control('prompt').addEventListener('input', () => {
    control('result').value = '';
    control('status').textContent = '';
    control('download').disabled = true;
  });
  control('prompt').addEventListener('submit', event => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    try {
      const draft = buildPrompt(fields.get('type'),fields.get('audience'),fields.get('objective'),fields.get('references'));
      control('result').value = JSON.stringify(draft,null,2);
      control('status').textContent = ready;
      control('download').disabled = false;
    } catch {
      control('status').textContent = missing;
    }
  });
  control('download').addEventListener('click', () => {
    const url = URL.createObjectURL(new Blob([control('result').value+'\n'],{type:'application/json'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'wery-prompt.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  for (const id of ['text','intensity']) control(id).addEventListener('input', () => {
    const preview = previewText(control('text').value,control('intensity').value);
    control('plain').textContent = preview.plain;
    control('styled').textContent = preview.styled;
  });
}
