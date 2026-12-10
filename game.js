'use strict';

const physical = {
  skin: ['Tom de pele', ['Claro', 'Pêssego', 'Dourado', 'Castanho', 'Marrom', 'Retinto']],
  hair: ['Cabelo', ['Curto', 'Ondulado', 'Longo', 'Coque', 'Raspado']],
  hairColor: ['Cor do cabelo', ['Preto', 'Castanho', 'Loiro', 'Ruivo', 'Grisalho']],
  eyes: ['Olhos', ['Castanhos', 'Azuis', 'Verdes']],
  brow: ['Sobrancelhas', ['Retas', 'Arqueadas']],
  mouth: ['Expressão', ['Sorriso', 'Neutra', 'Sorriso aberto']],
  beard: ['Barba', ['Sem barba', 'Bigode', 'Barba cheia']],
  face: ['Formato do rosto', ['Oval', 'Redondo', 'Quadrado']],
  freckles: ['Sardas', ['Sem sardas', 'Com sardas']],
};

const categories = {
  top: 'Parte de cima', bottom: 'Parte de baixo', shoes: 'Calçados',
  hat: 'Chapéus e bonés', glasses: 'Óculos', accessory: 'Acessórios',
};

// Cada posição nesta lista corresponde a um código, começando em 1.
const items = [
  ['top','Camiseta azul','#355da8',0], ['bottom','Calça jeans','#436792',0],
  ['shoes','Tênis branco','#f5f6fa',0], ['hat','Boné azul','#2e4e92',0],
  ['glasses','Óculos redondos','#423852',0], ['accessory','Mochila coral','#d46667',0],
  ['top','Moletom verde','#4b897a',1], ['bottom','Bermuda caqui','#c3a178',1],
  ['shoes','Botas de trilha','#84573f',1], ['hat','Gorro coral','#ca6577',1],
  ['glasses','Óculos quadrados','#1f293b',1], ['accessory','Lenço dourado','#ecb649',1],
  ['top','Jaqueta azul-marinho','#22366c',2], ['bottom','Saia vinho','#933d62',2],
  ['shoes','Tênis vermelho','#cd5063',0], ['hat','Chapéu de palha','#d4a16b',2],
  ['glasses','Óculos de sol âmbar','#8d5728',2], ['accessory','Colar de estrela','#e7ae32',2],
  ['top','Regata lilás','#9578c2',3], ['bottom','Calça cargo verde','#66805c',3],
  ['shoes','Sapatos sociais','#333547',2], ['hat','Boina vinho','#973e5c',3],
  ['glasses','Óculos gatinho','#b74872',3], ['accessory','Brincos de argola','#e7ad38',3],
  ['top','Camisa polo branca','#e9ecf6',4], ['bottom','Bermuda esportiva','#3b416a',1],
  ['shoes','Botas azuis','#4768aa',1], ['hat','Boné verde','#418070',0],
  ['glasses','Óculos redondos turquesa','#288883',0], ['accessory','Mochila azul','#3e67b1',0],
  ['top','Camiseta listrada','#7264a5',5], ['bottom','Jeans escuro','#283759',0],
  ['shoes','Tênis lilás','#a68ace',0], ['hat','Gorro amarelo','#efbe59',1],
  ['glasses','Óculos de sol azuis','#284e91',2], ['accessory','Lenço vermelho','#c34654',1],
  ['top','Moletom rosa','#dd8da7',1], ['bottom','Saia azul','#506fba',2],
  ['shoes','Sapatos caramelo','#ad6746',2], ['hat','Chapéu azul','#5d7db8',2],
  ['glasses','Óculos quadrados brancos','#e1eaf8',1], ['accessory','Colar prateado','#8e9fbd',2],
  ['top','Jaqueta laranja','#d37342',2], ['bottom','Calça cargo grafite','#464d61',3],
  ['shoes','Botas bordô','#77354e',1], ['hat','Boina roxa','#724c9a',3],
  ['glasses','Óculos gatinho violeta','#7250a2',3], ['accessory','Brincos turquesa','#349b9b',3],
  ['top','Blusão do campus','#3958a1',6], ['hat','Coroa dourada','#e6a63c',4],
];

const $ = (id) => document.getElementById(id);
const storageKey = 'avatar-campus-v1';

function loadState() {
  let saved;
  try { saved = JSON.parse(localStorage.getItem(storageKey)); } catch {}
  const unlocked = Number.isInteger(saved?.unlocked)
    ? Math.min(items.length, Math.max(0, saved.unlocked)) : 0;
  const appearance = Object.fromEntries(Object.entries(physical).map(([key, [, options]]) => {
    const value = saved?.appearance?.[key];
    return [key, Number.isInteger(value) && options[value] !== undefined ? value : 0];
  }));
  const outfit = Object.fromEntries(Object.keys(categories).map((category) => {
    const code = saved?.outfit?.[category];
    return [category, Number.isInteger(code) && code <= unlocked && items[code - 1]?.[0] === category ? code : 0];
  }));
  return { unlocked, appearance, outfit };
}

const state = loadState();

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    $('save-note').textContent = 'Este navegador bloqueou o salvamento. O progresso dura até você sair desta página.';
  }
}

function path(ctx, shape, fill, stroke, width = 2) {
  const drawing = new Path2D(shape);
  if (fill) { ctx.fillStyle = fill; ctx.fill(drawing); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(drawing); }
}

function ellipse(ctx, x, y, rx, ry, color) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

function rect(ctx, x, y, w, h, radius, color) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, radius);
  ctx.fillStyle = color;
  ctx.fill();
}

function drawItem(ctx, [category, , color, variant]) {
  const light = '#f1f5ff';
  const outline = '#1e2e5545';
  if (category === 'top') {
    const shapes = [
      'M136 163L114 170 99 200 123 211 130 193 128 228H192L190 193 197 211 221 200 206 170 184 163Q160 181 136 163Z',
      'M134 162L114 170 99 221 119 227 130 196 127 232H193L190 196 201 227 221 221 206 170 186 162Q160 176 134 162Z',
      'M134 162L114 170 99 221 119 227 130 196 127 232H193L190 196 201 227 221 221 206 170 186 162L160 179Z',
      'M134 163H145Q160 185 175 163H186L190 188 193 228H127L130 188Z',
    ];
    path(ctx, shapes[[0,1,2,3,0,0,1][variant]], color, outline);
    if (variant === 1 || variant === 6) {
      path(ctx, 'M145 169L149 194M175 169L171 194', null, light, 2);
      path(ctx, 'M146 207H174L180 221H140Z', '#ffffff38');
    }
    if (variant === 2) {
      path(ctx, 'M160 179V231M136 184L147 192M184 184L173 192', null, light);
    }
    if (variant === 4) path(ctx, 'M137 163L151 166 160 179 169 166 183 163 178 181 167 177 160 189 153 177 142 181Z', '#8198bf');
    if (variant === 5) path(ctx, 'M131 192H189V198H131ZM130 205H190V211H130ZM129 218H191V224H129Z', '#ffffff9e');
    if (variant === 6) {
      rect(ctx, 151, 181, 18, 16, 4, light);
      path(ctx, 'M155 191L160 185 165 191 160 194Z', color);
    }
  } else if (category === 'bottom') {
    const shapes = [
      'M128 222H192L188 280H164L160 247 156 280H132Z',
      'M128 222H192L191 256H164L160 245 156 256H129Z',
      'M130 222H190L201 261H119Z',
      'M127 222H193L195 281H164L160 247 156 281H125Z',
    ];
    path(ctx, shapes[variant], color, outline);
    path(ctx, 'M130 230H190M145 232L137 241M175 232L183 241', null, '#ffffff60');
    if (variant === 3) {
      rect(ctx, 128, 249, 15, 16, 3, '#ffffff38');
      rect(ctx, 177, 249, 15, 16, 3, '#ffffff38');
    }
    if (variant === 2) path(ctx, 'M141 235L134 255M154 236L151 255M166 236L169 255M179 235L186 255', null, '#ffffff54');
  } else if (category === 'shoes') {
    const upper = variant === 1 ? 268 : 280;
    path(ctx, `M133 ${upper}H155L158 299H122Q118 289 133 286ZM165 ${upper}H187V286Q202 289 198 299H162Z`, color, outline);
    path(ctx, 'M122 298H158M162 298H198', null, variant === 2 ? '#25304b' : light, 4);
    if (variant !== 2) path(ctx, 'M137 287H149M171 287H183', null, '#405278', 2);
  } else if (category === 'hat') {
    const shapes = [
      'M111 75Q112 34 160 35Q204 35 210 73L224 79Q225 89 204 88L112 83Z',
      'M108 77Q108 28 160 29Q212 29 212 77Z',
      'M122 72L132 32Q160 21 188 32L200 72 223 77Q227 89 160 88Q93 89 97 77Z',
      'M107 76Q104 59 128 46Q166 20 200 45Q218 58 207 78Z',
      'M112 76L105 38 133 54 160 25 187 54 215 38 208 76Z',
    ];
    path(ctx, shapes[variant], color, outline, 2);
    path(ctx, 'M113 76Q160 69 207 76', null, variant === 4 ? '#fff0a5' : '#ffffff78', 5);
    if (variant === 1) ellipse(ctx, 160, 27, 12, 11, color);
    if (variant === 4) ellipse(ctx, 160, 58, 7, 9, '#b54463');
  } else if (category === 'glasses') {
    const shapes = [
      'M112 103A17 15 0 1 0 146 103A17 15 0 1 0 112 103ZM174 103A17 15 0 1 0 208 103A17 15 0 1 0 174 103Z',
      'M112 90H149L146 116H116ZM171 90H208L204 116H174Z',
      'M111 91H150L144 114Q131 126 117 113ZM170 91H209L203 113Q189 126 176 114Z',
      'M109 86L149 97Q150 120 131 119Q116 120 109 86ZM211 86L171 97Q170 120 189 119Q204 120 211 86Z',
    ];
    path(ctx, shapes[variant], variant === 2 ? color : '#e1f4ff55', color, 4);
    path(ctx, 'M148 102Q160 95 172 102', null, color, 4);
  } else if (variant === 0) {
    path(ctx, 'M135 165Q119 163 115 189L119 221M185 165Q201 163 205 189L201 221', null, color, 9);
    path(ctx, 'M194 179H209Q220 183 220 197V222Q219 230 207 229H194Z', color, outline);
    rect(ctx, 200, 208, 17, 13, 4, '#ffffff45');
  } else if (variant === 1) {
    path(ctx, 'M137 154Q161 165 183 154L187 171 175 176 190 205 172 212 158 176 134 170Z', color, outline);
  } else if (variant === 2) {
    path(ctx, 'M134 161Q160 205 186 161', null, color, 4);
    path(ctx, 'M160 185L164 193 173 194 167 200 168 209 160 205 152 209 153 200 147 194 156 193Z', color, outline);
  } else {
    path(ctx, 'M112 110A7 10 0 1 0 112 130A7 10 0 1 0 112 110ZM208 110A7 10 0 1 0 208 130A7 10 0 1 0 208 110Z', null, color, 4);
  }
}

function drawAvatar() {
  const ctx = $('avatar').getContext('2d');
  const a = state.appearance;
  const skin = ['#f4c1a9','#e8a486','#ce925e','#a96549','#864c39','#60372e'][a.skin];
  const hair = ['#25283b','#634236','#c98942','#aa5038','#838a9e'][a.hairColor];
  const eye = ['#623e43','#3a73ad','#48836b'][a.eyes];
  const equipped = (slot) => items[state.outfit[slot] - 1];
  ctx.clearRect(0, 0, 320, 320);
  ellipse(ctx, 160, 302, 65, 9, '#273f7722');

  if (a.hair === 2) path(ctx, 'M107 80Q109 37 160 36Q212 36 214 86L224 169Q195 184 160 164Q126 184 96 169Z', hair);
  if (a.hair === 3) ellipse(ctx, 161, 40, 28, 24, hair);
  path(ctx, 'M134 224H186L190 291H166L160 249 154 291H130Z', skin);
  path(ctx, 'M136 161L115 170Q108 176 105 191L96 225Q94 237 103 239Q111 241 116 229L130 194H190L204 229Q209 241 217 239Q226 237 224 225L215 191Q212 176 205 170L184 161Z', skin);
  rect(ctx, 143, 139, 34, 34, 10, skin);
  drawItem(ctx, equipped('bottom') || ['bottom','','#54647e',1]);
  drawItem(ctx, equipped('top') || ['top','','#aebbd1',0]);
  drawItem(ctx, equipped('shoes') || ['shoes','','#8796ac',0]);

  ellipse(ctx, 111, 106, 11, 13, skin);
  ellipse(ctx, 209, 106, 11, 13, skin);
  const faces = [
    'M112 83Q112 47 160 47Q208 47 208 83V109Q208 157 160 157Q112 157 112 109Z',
    'M109 99Q109 48 160 48Q211 48 211 99Q211 153 160 153Q109 153 109 99Z',
    'M112 77Q112 46 160 46Q208 46 208 77V126Q208 155 160 155Q112 155 112 126Z',
  ];
  path(ctx, faces[a.face], skin, '#76534838');
  const hairstyles = [
    'M109 96Q98 47 137 37Q179 24 205 54Q217 70 209 98L199 72Q170 75 153 55Q140 76 120 76Z',
    'M110 99Q91 86 103 70Q94 51 116 46Q117 29 138 36Q153 20 171 34Q193 25 202 45Q225 46 218 68Q228 85 208 99L198 68Q188 76 175 62Q165 75 149 62Q137 79 121 71Z',
    'M111 110Q98 75 111 52Q129 29 158 34Q202 31 211 68Q217 104 209 127L197 78Q163 76 147 55Q132 79 120 83Z',
    'M111 93Q99 56 134 43Q151 33 175 42Q213 46 210 93L197 71Q161 80 144 59Q135 73 119 77Z',
    'M114 68Q125 42 160 42Q195 42 206 68Q160 53 114 68Z',
  ];
  path(ctx, hairstyles[a.hair], hair);
  [134, 186].forEach((x) => {
    ellipse(ctx, x, 102, 10, 7, '#fff8f4');
    ellipse(ctx, x, 102, 4.8, 5.8, eye);
    ellipse(ctx, x + 1, 100, 1.5, 1.5, '#fff');
    path(ctx, a.brow ? `M${x - 9} 91q9 -7 18 0` : `M${x - 9} 89h18`, null, hair, 3);
  });
  path(ctx, 'M161 103L156 116Q159 119 165 116', null, '#76362c65', 2);
  if (a.freckles) [123, 129, 136, 183, 190, 196].forEach((x, i) => ellipse(ctx, x, 114 + i % 2 * 3, 1.8, 1.6, '#854434a8'));
  if (a.beard === 2) path(ctx, 'M114 116Q127 128 143 127Q160 118 177 127Q194 128 206 116Q201 156 160 157Q119 156 114 116Z', hair);
  if (a.beard === 1) path(ctx, 'M139 128Q144 120 160 124Q176 120 181 128Q172 134 160 129Q148 134 139 128Z', hair);
  const mouths = ['M151 133Q160 143 169 133','M152 135H168','M149 132H171Q160 150 149 132Z'];
  path(ctx, mouths[a.mouth], a.mouth === 2 ? '#fff2eb' : null, a.beard === 2 ? '#f2bbc1' : '#793d50', 2.4);

  ['accessory', 'glasses', 'hat'].forEach((slot) => {
    const item = equipped(slot);
    if (item) drawItem(ctx, item);
  });
}

function selectField(container, label, options, value, onChange) {
  const field = document.createElement('label');
  field.textContent = label;
  const select = document.createElement('select');
  options.forEach(([key, name]) => select.add(new Option(name, key)));
  select.value = value;
  select.addEventListener('change', () => {
    onChange(Number(select.value));
    save();
    drawAvatar();
  });
  field.append(select);
  container.append(field);
}

function renderWardrobe() {
  const container = $('wardrobe');
  container.replaceChildren();
  for (const [category, label] of Object.entries(categories)) {
    const options = [[0, 'Visual básico']];
    items.slice(0, state.unlocked).forEach(([slot, name], index) => {
      if (slot === category) options.push([index + 1, name]);
    });
    if (options.length > 1) {
      selectField(container, label, options, state.outfit[category], (value) => {
        state.outfit[category] = value;
      });
    }
  }
  $('wardrobe-help').textContent = state.unlocked
    ? 'Combine os itens que você já desbloqueou.'
    : 'As roupas e os acessórios aparecem aqui quando você abre as caixas.';
}

function updateProgress() {
  const complete = state.unlocked === items.length;
  $('count').textContent = `${state.unlocked} / ${items.length}`;
  $('progress').value = state.unlocked;
  $('code').disabled = complete;
  $('open').disabled = complete;
  $('code').placeholder = complete ? '' : String(state.unlocked + 1);
  $('hint').textContent = complete ? 'Aplausos! Você desbloqueou toda a coleção.' : `Próximo código: ${state.unlocked + 1}`;
}

function showReward(code) {
  const item = items[code - 1];
  const ctx = $('reward').getContext('2d');
  const framing = {top:[160,195,124], bottom:[160,249,105], shoes:[160,283,106],
    hat:[160,60,150], glasses:[160,103,126],
    accessory:[[167,197,137],[160,182,92],[160,183,82],[160,120,136]][item[3]]};
  const [x, y, span] = framing[item[0]];
  ctx.clearRect(0, 0, 320, 320);
  ctx.save();
  ctx.translate(160, 160);
  ctx.scale(245 / span, 245 / span);
  ctx.translate(-x, -y);
  drawItem(ctx, item);
  ctx.restore();
  $('gift').hidden = true;
  $('reward').hidden = false;
  $('reveal').classList.add('celebrate');
  $('result').textContent = `Você ganhou: ${item[1]}!`;
}

let opening = false;
$('redeem').addEventListener('submit', (event) => {
  event.preventDefault();
  if (opening || state.unlocked === items.length) return;
  const raw = $('code').value.trim();
  const code = Number(raw);
  const next = state.unlocked + 1;
  $('feedback').textContent = '';
  if (!/^[0-9]+$/.test(raw) || code < 1 || code > items.length) {
    $('feedback').textContent = 'Digite um número de 1 a 50.';
    return;
  }
  if (code !== next) {
    $('feedback').textContent = code < next
      ? `Essa caixa já foi aberta. Digite ${next}.`
      : `Abra as caixas em ordem. Agora digite ${next}.`;
    return;
  }

  opening = true;
  $('code').readOnly = true;
  $('open').disabled = true;
  $('reward').hidden = true;
  $('reveal').classList.remove('celebrate');
  $('gift').hidden = false;
  $('gift').classList.add('opening');
  $('result').textContent = 'Rufem os tambores…';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.setTimeout(() => {
    state.unlocked = code;
    state.outfit[items[code - 1][0]] = code;
    save();
    $('gift').classList.remove('opening');
    showReward(code);
    renderWardrobe();
    drawAvatar();
    $('code').value = '';
    $('code').readOnly = false;
    opening = false;
    updateProgress();
    if (!$('code').disabled) $('code').focus();
  }, reducedMotion ? 0 : 1000);
});

Object.entries(physical).forEach(([key, [label, options]]) => {
  selectField($('appearance'), label, options.map((name, index) => [index, name]), state.appearance[key], (value) => {
    state.appearance[key] = value;
  });
});
updateProgress();
renderWardrobe();
drawAvatar();
if (state.unlocked) showReward(state.unlocked);
