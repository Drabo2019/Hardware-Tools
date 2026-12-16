#!/usr/bin/env node
// Synchronise le dépôt publié (Drabo2019/electron-mouvement, aplati) avec l'état COMMITÉ de ce dépôt de travail.
//   app/*            -> racine (src, public, scripts, index.html, package*.json, tsconfig.json, vite.config.ts)
//   vault/*.md       -> docs/
//   brand/icon.svg   -> brand/icon.svg
// Inchangés côté publié : README, licences, .gitignore, .github (workflow propre à ce dépôt).
//
//   node publish/sync-publie.mjs           simulation : prépare la copie et montre ce qui changerait
//   node publish/sync-publie.mjs --push    commit puis push sur main du dépôt publié
//   options : --message "texte"  (sinon : sujet du dernier commit de travail)
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const REMOTE = 'https://github.com/Drabo2019/electron-mouvement.git';
const work = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const push = args.includes('--push');
const mi = args.indexOf('--message');
const run = (cmd, a, cwd) => execFileSync(cmd, a, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] }).trim();
const git = (a, cwd = work) => run('git', a, cwd);

// 1. Source : le dernier commit (jamais l'arbre de travail, qui est en CRLF et peut contenir du travail en cours)
if (git(['status', '--porcelain', '--', 'app', 'vault', 'brand'])) console.warn('⚠ Modifications non commitées dans app/, vault/ ou brand/ : elles ne seront PAS publiées (seul HEAD l\'est).');
const head = git(['rev-parse', '--short', 'HEAD']);
const subject = git(['log', '-1', '--format=%s']);
const base = join(tmpdir(), 'electron-mouvement-sync');
const src = join(base, 'src'), pub = join(base, 'pub'), tarFile = join(base, 'head.tar');
rmSync(src, { recursive: true, force: true }); mkdirSync(src, { recursive: true });
git(['archive', '--format=tar', '-o', tarFile, 'HEAD', 'app', 'vault', 'brand']);
run('tar', ['-xf', 'head.tar', '-C', 'src'], base); // chemins relatifs : le tar de Git Bash prend « C: » pour un hôte distant

// 2. Dépôt publié : clone au premier passage, puis alignement sur origin/main
if (!existsSync(join(pub, '.git'))) run('git', ['clone', '-q', REMOTE, pub]);
git(['fetch', '-q', 'origin'], pub); git(['checkout', '-q', 'main'], pub); git(['reset', '-q', '--hard', 'origin/main'], pub); git(['clean', '-qfd'], pub);

// 3. Copie
for (const d of ['src', 'public', 'scripts']) { rmSync(join(pub, d), { recursive: true, force: true }); cpSync(join(src, 'app', d), join(pub, d), { recursive: true }); }
for (const f of ['index.html', 'package.json', 'package-lock.json', 'tsconfig.json', 'vite.config.ts']) cpSync(join(src, 'app', f), join(pub, f));
if (existsSync(join(src, 'app', '.env'))) cpSync(join(src, 'app', '.env'), join(pub, '.env')); // réglages publics des comptes (scripts/supabase.md)
mkdirSync(join(pub, 'brand'), { recursive: true }); cpSync(join(src, 'brand', 'icon.svg'), join(pub, 'brand', 'icon.svg'));
mkdirSync(join(pub, 'docs'), { recursive: true });
for (const f of readdirSync(join(pub, 'docs')).filter(f => f.endsWith('.md'))) rmSync(join(pub, 'docs', f)); // une note supprimée côté travail disparaît aussi
for (const f of readdirSync(join(src, 'vault')).filter(f => f.endsWith('.md'))) cpSync(join(src, 'vault', f), join(pub, 'docs', f));

// 4. Bilan, puis commit et push si demandé
git(['add', '-A'], pub);
const changes = git(['status', '--short'], pub);
if (!changes) { console.log(`✓ Le dépôt publié est déjà à jour (travail @ ${head}).`); process.exit(0); }
const n = k => changes.split('\n').filter(l => l.startsWith(k)).length;
console.log(`Travail @ ${head} : ${n('A')} ajouté(s), ${n('M')} modifié(s), ${n('D')} supprimé(s), ${n('R')} renommé(s).`);
if (!push) { console.log('Simulation : rien n\'est publié. Relancez avec --push (copie préparée dans ' + pub + ').'); process.exit(0); }
const message = mi >= 0 ? args[mi + 1] : subject;
git(['commit', '-q', '-m', `${message}\n\nSynchronisé depuis l'atelier (Hardware-Tools @ ${head}).`], pub);
console.log(git(['push', 'origin', 'main'], pub) || '✓ Poussé sur Drabo2019/electron-mouvement (main). La CI vérifie puis déploie.');
