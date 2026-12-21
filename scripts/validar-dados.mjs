// Uso: node scripts/validar-dados.mjs
import { readFileSync } from 'node:fs';

const ler = (nome) => JSON.parse(readFileSync(new URL(`../data/${nome}`, import.meta.url), 'utf8'));
const categorias = new Set(ler('categorias.json').map((c) => c.id));
const territorios = new Set(ler('territorios.json').territorios.map((t) => t.id));
const erros = [];
const ids = new Set();

for (const { geometry, properties: p } of ler('equipamentos.geojson').features) {
  const erro = (msg) => erros.push(`${p.id ?? p.nome ?? '?'}: ${msg}`);
  for (const campo of ['id', 'nome', 'categoria', 'subcategoria', 'data_consulta', 'status']) {
    if (!p[campo]) erro(`falta "${campo}"`);
  }
  if (ids.has(p.id)) erro('id repetido');
  ids.add(p.id);
  if (!categorias.has(p.categoria)) erro('categoria desconhecida');
  if (p.territorio_cras && !territorios.has(p.territorio_cras)) erro('território desconhecido');
  if (!p.fonte?.nome || !/^https?:\/\//.test(p.fonte?.url ?? '')) erro('fonte incompleta');
  if (p.status && !['confirmado', 'estimado', 'pendente'].includes(p.status)) erro('status inválido');
  if (p.subcategoria === 'Acolhimento' && (geometry || p.endereco || p.telefone)) erro('acolhimento não pode ter endereço, telefone nem posição');
  if (geometry) {
    const [lon, lat] = geometry.coordinates;
    // Caixa aproximada em torno de Suzano: pega latitude/longitude trocadas.
    if (!(lon > -46.45 && lon < -46.2 && lat > -23.8 && lat < -23.45)) erro('coordenada fora de Suzano');
    if (!p.coordenada_precisao) erro('falta "coordenada_precisao"');
  }
}

if (erros.length) {
  console.error(erros.join('\n'));
  process.exit(1);
}
console.log(`OK: ${ids.size} equipamentos válidos.`);
