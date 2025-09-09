#!/usr/bin/env node

import { readFileSync, existsSync, writeFileSync } from 'fs';
import { join } from 'path';
import * as levels from './levels.js';

const STUDENT_SEED = process.env.STUDENT_SEED || 'default-seed';
const SERVER_URL = 'http://localhost:3000';

// ANSI colors pour output
const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  reset: '\x1b[0m',
  bold: '\x1b[1m'
};

const colorize = (text: string, color: keyof typeof colors): string =>
  `${colors[color]}${text}${colors.reset}`;

// Interface pour résultats de test
interface TestResult {
  level: string;
  passed: boolean;
  error?: string;
  duration: number;
  noteChecked: boolean;
  noteValid: boolean;
}

interface RunnerStats {
  totalLevels: number;
  passedLevels: number;
  failedLevels: number;
  notesValid: number;
  totalDuration: number;
  seed: string;
}

// Utilitaires de test
const delay = (ms: number): Promise<void> =>
  new Promise(resolve => setTimeout(resolve, ms));

const timeout = <T>(promise: Promise<T>, ms: number): Promise<T> =>
  Promise.race([
    promise,
    new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('Test timeout')), ms)
    )
  ]);

// Vérification des notes de compréhension
const checkLevelNote = (level: string): { exists: boolean; valid: boolean } => {
  const notePath = join(process.cwd(), 'notes', `${level.toLowerCase()}.txt`);
  
  if (!existsSync(notePath)) {
    return { exists: false, valid: false };
  }
  
  try {
    const noteContent = readFileSync(notePath, 'utf-8');
    const requiredTags = ['IDEE:', 'ERREUR_EVITEE:', 'CHOIX:', 'CONTRE_EXEMPLE:'];
    const hasAllTags = requiredTags.every(tag => noteContent.includes(tag));
    
    // Vérifier que chaque section a du contenu (pas juste les tags)
    const hasContent = requiredTags.every(tag => {
      const tagIndex = noteContent.indexOf(tag);
      if (tagIndex === -1) return false;
      const lineEnd = noteContent.indexOf('\n', tagIndex);
      const content = noteContent.substring(tagIndex + tag.length, lineEnd === -1 ? undefined : lineEnd).trim();
      return content.length > 5; // Au moins quelques mots
    });
    
    return { exists: true, valid: hasAllTags && hasContent };
  } catch {
    return { exists: true, valid: false };
  }
};

// Vérification que le serveur fonctionne
const checkServer = async (): Promise<boolean> => {
  try {
    const response = await fetch(`${SERVER_URL}/api/health`);
    return response.ok;
  } catch {
    return false;
  }
};

// Tests par niveau
const runLevelTests = async (): Promise<TestResult[]> => {
  const results: TestResult[] = [];
  
  // L01 Tests
  console.log(colorize('Testing L01: Destructuring et Spread...', 'cyan'));
  const l01Start = performance.now();
  try {
    const testItem: levels.Item = {
      id: 'TEST001',
      title: 'Test Movie',
      type: 'movie',
      category: 'test',
      year: 2023,
      rating: 8.5,
      tags: ['action', 'test', 'demo'],
      related: ['TEST002']
    };
    
    const info = levels.L01_extractItemInfo(testItem);
    
    // Vérifications
    if (info.title !== 'Test Movie') throw new Error('extractItemInfo: wrong title');
    if (info.year !== 2023) throw new Error('extractItemInfo: wrong year');
    if (info.firstTag !== 'action') throw new Error('extractItemInfo: wrong firstTag');
    
    const items = [testItem];
    const updates = [{ rating: 9.0 }];
    const merged = levels.L01_mergeItemsData(items, updates);
    
    if (merged[0]?.rating !== 9.0) throw new Error('mergeItemsData: rating not updated');
    if (merged[0]?.title !== 'Test Movie') throw new Error('mergeItemsData: title modified incorrectly');
    
    const { exists: noteExists, valid: noteValid } = checkLevelNote('L01');
    const l01Duration = performance.now() - l01Start;
    
    results.push({
      level: 'L01',
      passed: true,
      duration: l01Duration,
      noteChecked: noteExists,
      noteValid: noteValid
    });
    
    console.log(colorize('  ✅ L01 passed', 'green'));
  } catch (error: any) {
    const { exists: noteExists, valid: noteValid } = checkLevelNote('L01');
    const l01Duration = performance.now() - l01Start;
    
    results.push({
      level: 'L01',
      passed: false,
      error: error.message,
      duration: l01Duration,
      noteChecked: noteExists,
      noteValid: noteValid
    });
    
    console.log(colorize(`  ❌ L01 failed: ${error.message}`, 'red'));
  }
  
  // L02 Tests
  console.log(colorize('Testing L02: Map/Set et Immutabilité...', 'cyan'));
  const l02Start = performance.now();
  try {
    const testItems: levels.Item[] = [
      { id: 'A', title: 'Item A', type: 'movie', category: 'action', year: 2020, rating: 8, tags: [], related: [] },
      { id: 'B', title: 'Item B', type: 'book', category: 'action', year: 2021, rating: 7, tags: [], related: [] },
      { id: 'A', title: 'Item A Duplicate', type: 'movie', category: 'drama', year: 2020, rating: 8, tags: [], related: [] }
    ];
    
    const deduplicated = levels.L02_deduplicateItems(testItems);
    if (deduplicated.length !== 2) throw new Error('deduplicateItems: should remove duplicates');
    
    const index = levels.L02_createItemIndex(deduplicated);
    if (!(index instanceof Map)) throw new Error('createItemIndex: should return Map');
    if (!index.has('action')) throw new Error('createItemIndex: missing action category');
    if (index.get('action')?.length !== 2) throw new Error('createItemIndex: wrong count for action category');
    
    const { exists: noteExists, valid: noteValid } = checkLevelNote('L02');
    const l02Duration = performance.now() - l02Start;
    
    results.push({
      level: 'L02',
      passed: true,
      duration: l02Duration,
      noteChecked: noteExists,
      noteValid: noteValid
    });
    
    console.log(colorize('  ✅ L02 passed', 'green'));
  } catch (error: any) {
    const { exists: noteExists, valid: noteValid } = checkLevelNote('L02');
    const l02Duration = performance.now() - l02Start;
    
    results.push({
      level: 'L02',
      passed: false,
      error: error.message,
      duration: l02Duration,
      noteChecked: noteExists,
      noteValid: noteValid
    });
    
    console.log(colorize(`  ❌ L02 failed: ${error.message}`, 'red'));
  }
  
  // L03 Tests
  console.log(colorize('Testing L03: Template Literals et Closures...', 'cyan'));
  const l03Start = performance.now();
  try {
    const urlBuilder = levels.L03_createUrlBuilder('http://localhost:3000/api');
    const searchUrl = urlBuilder('/search', { q: 'matrix', limit: '10' });
    
    if (!searchUrl.includes('matrix')) throw new Error('createUrlBuilder: query param missing');
    if (!searchUrl.includes('limit=10')) throw new Error('createUrlBuilder: limit param missing');
    
    const formatter = levels.L03_createItemFormatter('${title} (${year}) - ${rating}/10');
    const testItem: levels.Item = { id: 'T', title: 'Test', type: 'movie', category: 'test', year: 2023, rating: 8.5, tags: [], related: [] };
    const formatted = formatter(testItem);
    
    if (!formatted.includes('Test (2023)')) throw new Error('createItemFormatter: template not applied');
    if (!formatted.includes('8.5/10')) throw new Error('createItemFormatter: rating not interpolated');
    
    const { exists: noteExists, valid: noteValid } = checkLevelNote('L03');
    const l03Duration = performance.now() - l03Start;
    
    results.push({
      level: 'L03',
      passed: true,
      duration: l03Duration,
      noteChecked: noteExists,
      noteValid: noteValid
    });
    
    console.log(colorize('  ✅ L03 passed', 'green'));
  } catch (error: any) {
    const { exists: noteExists, valid: noteValid } = checkLevelNote('L03');
    const l03Duration = performance.now() - l03Start;
    
    results.push({
      level: 'L03',
      passed: false,
      error: error.message,
      duration: l03Duration,
      noteChecked: noteExists,
      noteValid: noteValid
    });
    
    console.log(colorize(`  ❌ L03 failed: ${error.message}`, 'red'));
  }
  
  // L04 Tests
  console.log(colorize('Testing L04: This, Bind, Call, Apply...', 'cyan'));
  const l04Start = performance.now();
  try {
    const processor = new levels.L04_ItemProcessor('PREFIX');
    const testItem: levels.Item = { id: 'T', title: 'Test', type: 'movie', category: 'test', year: 2023, rating: 8, tags: [], related: [] };
    
    const singleResult = processor.processTitle(testItem);
    if (!singleResult.startsWith('PREFIX:')) throw new Error('processTitle: prefix missing');
    
    const multipleResults = processor.processMultiple([testItem]);
    if (multipleResults.length !== 1) throw new Error('processMultiple: wrong length');
    if (!multipleResults[0]?.startsWith('PREFIX:')) throw new Error('processMultiple: this context lost');
    
    const bound = levels.L04_bindMethods(processor, ['processTitle']);
    if (typeof bound.processTitle !== 'function') throw new Error('bindMethods: should return bound function');
    
    const { exists: noteExists, valid: noteValid } = checkLevelNote('L04');
    const l04Duration = performance.now() - l04Start;
    
    results.push({
      level: 'L04',
      passed: true,
      duration: l04Duration,
      noteChecked: noteExists,
      noteValid: noteValid
    });
    
    console.log(colorize('  ✅ L04 passed', 'green'));
  } catch (error: any) {
    const { exists: noteExists, valid: noteValid } = checkLevelNote('L04');
    const l04Duration = performance.now() - l04Start;
    
    results.push({
      level: 'L04',
      passed: false,
      error: error.message,
      duration: l04Duration,
      noteChecked: noteExists,
      noteValid: noteValid
    });
    
    console.log(colorize(`  ❌ L04 failed: ${error.message}`, 'red'));
  }
  
  // L05 Tests
  console.log(colorize('Testing L05: Event Loop et Microtasks...', 'cyan'));
  const l05Start = performance.now();
  try {
    const executionOrder = await timeout(levels.L05_orderOfExecution(), 1000);
    const expectedOrder = ['sync', 'micro1', 'micro2', 'macro'];
    
    if (JSON.stringify(executionOrder) !== JSON.stringify(expectedOrder)) {
      throw new Error(`orderOfExecution: wrong order. Got ${JSON.stringify(executionOrder)}, expected ${JSON.stringify(expectedOrder)}`);
    }
    
    const chainResult = await timeout(levels.L05_createMicrotaskChain(['a', 'b', 'c']), 1000);
    if (chainResult.length !== 3) throw new Error('createMicrotaskChain: wrong length');
    
    const { exists: noteExists, valid: noteValid } = checkLevelNote('L05');
    const l05Duration = performance.now() - l05Start;
    
    results.push({
      level: 'L05',
      passed: true,
      duration: l05Duration,
      noteChecked: noteExists,
      noteValid: noteValid
    });
    
    console.log(colorize('  ✅ L05 passed', 'green'));
  } catch (error: any) {
    const { exists: noteExists, valid: noteValid } = checkLevelNote('L05');
    const l05Duration = performance.now() - l05Start;
    
    results.push({
      level: 'L05',
      passed: false,
      error: error.message,
      duration: l05Duration,
      noteChecked: noteExists,
      noteValid: noteValid
    });
    
    console.log(colorize(`  ❌ L05 failed: ${error.message}`, 'red'));
  }
  
  // Pour les autres niveaux (L06-L25), on vérifie seulement que les fonctions existent
  // et qu'elles ne thrown pas immédiatement (tests complets nécessiteraient serveur running)
  for (const level of levels.ALL_LEVELS.slice(5)) {
    console.log(colorize(`Testing ${level}: Function signatures...`, 'cyan'));
    const levelStart = performance.now();
    
    try {
      // Vérifier que les fonctions du niveau existent et ont le bon type
      let passed = true;
      let errorMessage = '';
      
      // Chaque niveau a ses propres fonctions - on teste leur existence
      const levelPrefix = level.toLowerCase();
      
      // Chercher les exports qui commencent par le préfixe du niveau
      const levelFunctions = Object.keys(levels).filter(key => key.startsWith(`${level}_`));
      
      if (levelFunctions.length === 0) {
        // Niveaux sans fonctions individuelles (ex: classes, types)
        passed = true;
      } else {
        // Vérifier que les fonctions existent et sont callable
        for (const funcName of levelFunctions) {
          const func = (levels as any)[funcName];
          if (typeof func !== 'function' && typeof func !== 'object') {
            passed = false;
            errorMessage = `${funcName} is not implemented or wrong type`;
            break;
          }
        }
      }
      
      const { exists: noteExists, valid: noteValid } = checkLevelNote(level);
      const levelDuration = performance.now() - levelStart;
      
      results.push({
        level,
        passed,
        error: errorMessage || '',
        duration: levelDuration,
        noteChecked: noteExists,
        noteValid: noteValid
      });
      
      if (passed) {
        console.log(colorize(`  ✅ ${level} signature check passed`, 'green'));
      } else {
        console.log(colorize(`  ❌ ${level} failed: ${errorMessage}`, 'red'));
      }
      
    } catch (error: any) {
      const { exists: noteExists, valid: noteValid } = checkLevelNote(level);
      const levelDuration = performance.now() - levelStart;
      
      results.push({
        level,
        passed: false,
        error: error.message,
        duration: levelDuration,
        noteChecked: noteExists,
        noteValid: noteValid
      });
      
      console.log(colorize(`  ❌ ${level} failed: ${error.message}`, 'red'));
    }
  }
  
  return results;
};

// Génération du rapport markdown
const generateMarkdownReport = (results: TestResult[], stats: RunnerStats): string => {
  let markdown = `# 🏋️ ASYNC GYM - RAPPORT D'ÉVALUATION\n\n`;
  
  markdown += `**Date:** ${new Date().toLocaleString('fr-FR')}\n`;
  markdown += `**Étudiant:** ${stats.seed}\n\n`;
  
  // Statistiques générales
  markdown += `## 📊 Statistiques générales\n\n`;
  markdown += `- **Niveaux testés:** ${stats.totalLevels}\n`;
  markdown += `- **✅ Niveaux réussis:** ${stats.passedLevels}\n`;
  markdown += `- **❌ Niveaux échoués:** ${stats.failedLevels}\n`;
  markdown += `- **⏱️ Durée totale:** ${Math.round(stats.totalDuration)}ms\n`;
  markdown += `- **📝 Notes valides:** ${stats.notesValid}/${stats.totalLevels}\n\n`;
  
  // Score final
  const baseScore = calculateScore(results);
  const bonusScore = stats.notesValid === stats.totalLevels ? 2 : 0;
  const finalScore = baseScore + bonusScore;
  
  markdown += `## 🏆 SCORE FINAL\n\n`;
  markdown += `- **Score de base:** ${baseScore}/20\n`;
  markdown += `- **Bonus notes:** +${bonusScore}\n`;
  markdown += `- **🎯 TOTAL:** ${finalScore}/22\n\n`;
  
  if (finalScore >= 18) {
    markdown += `### 🎉 Excellent travail ! Async mastery achieved!\n\n`;
  } else if (finalScore >= 14) {
    markdown += `### 👍 Bon travail ! Quelques améliorations possibles.\n\n`;
  } else {
    markdown += `### 💪 Continue tes efforts ! Vérifie les erreurs ci-dessous.\n\n`;
  }
  
  // Détail par niveau
  markdown += `## 📋 Détail par niveau\n\n`;
  
  const categories = levels.LEVEL_CATEGORIES;
  for (const [categoryName, categoryLevels] of Object.entries(categories)) {
    markdown += `### ${categoryName}\n\n`;
    
    for (const level of categoryLevels) {
      const result = results.find(r => r.level === level);
      if (!result) continue;
      
      const status = result.passed ? '✅' : '❌';
      const noteStatus = result.noteValid ? '📝✅' : result.noteChecked ? '📝⚠️' : '📝❌';
      const duration = Math.round(result.duration);
      
      markdown += `- **${status} ${level}** (${duration}ms) ${noteStatus}\n`;
      
      if (result.error) {
        markdown += `  - ⚠️ **Erreur:** ${result.error}\n`;
      }
      if (!result.noteValid && result.noteChecked) {
        markdown += `  - 📝 **Note:** Format invalide (manque IDEE/ERREUR_EVITEE/CHOIX/CONTRE_EXEMPLE)\n`;
      }
      if (!result.noteChecked) {
        markdown += `  - 📝 **Note:** Fichier \`notes/${level.toLowerCase()}.txt\` manquant\n`;
      }
    }
    markdown += `\n`;
  }
  
  // Instructions
  markdown += `## ℹ️ Instructions\n\n`;
  markdown += `Pour continuer :\n`;
  markdown += `1. **Implémenter** les fonctions dans \`src/gym/levels.ts\`\n`;
  markdown += `2. **Créer** les fichiers de notes \`notes/lXX.txt\`\n`;
  markdown += `3. **Build:** \`npm run build\`\n`;
  markdown += `4. **Test:** \`npm run gym\`\n\n`;
  
  markdown += `**Pour débugger :**\n`;
  markdown += `- \`npm run dev\` (lance serveur + watch TypeScript)\n`;
  markdown += `- \`http://localhost:3000\` (teste frontend)\n`;
  markdown += `- \`STUDENT_SEED=ton-nom npm run gym\` (runner avec seed personnalisé)\n\n`;
  
  markdown += `---\n`;
  markdown += `*Rapport généré automatiquement par Async Gym*\n`;
  
  return markdown;
};

// Affichage des résultats finaux
const displayResults = (results: TestResult[], stats: RunnerStats): void => {
  console.log('\n' + colorize('=' .repeat(60), 'blue'));
  console.log(colorize(' ASYNC GYM - RÉSULTATS FINAUX', 'bold'));
  console.log(colorize('=' .repeat(60), 'blue'));
  
  console.log(`\n📊 ${colorize('Statistiques générales:', 'bold')}`);
  console.log(`   Seed étudiant: ${colorize(stats.seed, 'cyan')}`);
  console.log(`   Niveaux testés: ${stats.totalLevels}`);
  console.log(`   ${colorize(`✅ Passés: ${stats.passedLevels}`, 'green')}`);
  console.log(`   ${colorize(`❌ Échecs: ${stats.failedLevels}`, 'red')}`);
  console.log(`   ⏱️  Durée totale: ${Math.round(stats.totalDuration)}ms`);
  
  console.log(`\n📝 ${colorize('Micro-livrables (notes):', 'bold')}`);
  console.log(`   Notes valides: ${colorize(`${stats.notesValid}/${stats.totalLevels}`, stats.notesValid === stats.totalLevels ? 'green' : 'yellow')}`);
  
  console.log(`\n📋 ${colorize('Détail par niveau:', 'bold')}`);
  
  // Grouper par catégorie
  const categories = levels.LEVEL_CATEGORIES;
  for (const [categoryName, categoryLevels] of Object.entries(categories)) {
    console.log(`\n  ${colorize(categoryName, 'bold')}`);
    
    for (const level of categoryLevels) {
      const result = results.find(r => r.level === level);
      if (!result) continue;
      
      const status = result.passed ? colorize('✅', 'green') : colorize('❌', 'red');
      const note = result.noteValid ? colorize('📝✅', 'green') : 
                   result.noteChecked ? colorize('📝❌', 'yellow') : colorize('📝❌', 'red');
      const duration = Math.round(result.duration);
      
      console.log(`    ${status} ${level} (${duration}ms) ${note}`);
      if (result.error) {
        console.log(`       ${colorize(`Error: ${result.error}`, 'red')}`);
      }
      if (!result.noteValid && result.noteChecked) {
        console.log(`       ${colorize('Note: Format invalide (manque IDEE/ERREUR_EVITEE/CHOIX/CONTRE_EXEMPLE)', 'yellow')}`);
      }
      if (!result.noteChecked) {
        console.log(`       ${colorize(`Note: Fichier notes/${level.toLowerCase()}.txt manquant`, 'yellow')}`);
      }
    }
  }
  
  // Score final
  const baseScore = calculateScore(results);
  const bonusScore = stats.notesValid === stats.totalLevels ? 2 : 0;
  const finalScore = baseScore + bonusScore;
  
  console.log(`\n🏆 ${colorize('SCORE FINAL:', 'bold')}`);
  console.log(`   Base: ${colorize(`${baseScore}/20`, baseScore >= 16 ? 'green' : baseScore >= 12 ? 'yellow' : 'red')}`);
  console.log(`   Bonus notes: ${colorize(`+${bonusScore}`, bonusScore > 0 ? 'green' : 'red')}`);
  console.log(`   ${colorize(`Total: ${finalScore}/22`, finalScore >= 18 ? 'green' : finalScore >= 14 ? 'yellow' : 'red')}`);
  
  if (finalScore >= 18) {
    console.log(`\n${colorize('🎉 Excellent travail ! Async mastery achieved!', 'green')}`);
  } else if (finalScore >= 14) {
    console.log(`\n${colorize('👍 Bon travail ! Quelques améliorations possibles.', 'yellow')}`);
  } else {
    console.log(`\n${colorize('💪 Continue tes efforts ! Check les erreurs ci-dessus.', 'red')}`);
  }
  
  console.log(`\n${colorize('ℹ️  Pour débugger:', 'blue')}`);
  console.log(`   npm run dev (lance serveur + watch TypeScript)`);
  console.log(`   http://localhost:3000 (teste frontend)`);
  console.log(`   STUDENT_SEED=ton-nom npm run gym (lance runner)`);
};

const calculateScore = (results: TestResult[]): number => {
  const categoryScores = {
    'L01,L02,L03,L04,L05,L06,L07,L08': 8,
    'L09,L10,L11,L12': 6,
    'L13,L14,L15,L16,L17': 4,
    'L18,L19,L20': 2
  };
  
  let totalScore = 0;
  
  for (const [levels, maxScore] of Object.entries(categoryScores)) {
    const categoryLevels = levels.split(',');
    const passedInCategory = results.filter(r => 
      categoryLevels.includes(r.level) && r.passed
    ).length;
    
    const scoreInCategory = Math.round((passedInCategory / categoryLevels.length) * maxScore);
    totalScore += scoreInCategory;
  }
  
  return totalScore;
};

// Runner principal
const runGym = async (): Promise<void> => {
  const startTime = performance.now();
  
  console.log(colorize('🏋️  ASYNC GYM RUNNER', 'bold'));
  console.log(colorize('===================', 'blue'));
  console.log(`Student seed: ${colorize(STUDENT_SEED, 'cyan')}`);
  console.log(`Date: ${new Date().toISOString()}\n`);
  
  // Vérifier que le serveur est accessible
  console.log(colorize('Checking server status...', 'yellow'));
  const serverOk = await checkServer();
  if (!serverOk) {
    console.log(colorize('⚠️  Warning: Server not running. Some tests may fail.', 'yellow'));
    console.log(colorize('   Start with: npm run dev', 'blue'));
  } else {
    console.log(colorize('✅ Server is running', 'green'));
  }
  
  console.log('\n' + colorize('Running level tests...', 'bold'));
  const results = await runLevelTests();
  
  const endTime = performance.now();
  const stats: RunnerStats = {
    totalLevels: results.length,
    passedLevels: results.filter(r => r.passed).length,
    failedLevels: results.filter(r => !r.passed).length,
    notesValid: results.filter(r => r.noteValid).length,
    totalDuration: endTime - startTime,
    seed: STUDENT_SEED
  };
  
  displayResults(results, stats);
  
  // Génération du rapport markdown
  try {
    const markdownReport = generateMarkdownReport(results, stats);
    const reportPath = join(process.cwd(), 'RAPPORT_GYM.md');
    writeFileSync(reportPath, markdownReport, 'utf-8');
    console.log(`\n📄 ${colorize('Rapport sauvegardé dans:', 'blue')} ${colorize('RAPPORT_GYM.md', 'cyan')}`);
    console.log(`${colorize('Ouvre ce fichier pour voir tes résultats détaillés !', 'yellow')}\n`);
  } catch (error) {
    console.log(`${colorize('Erreur lors de la sauvegarde du rapport:', 'red')} ${error}`);
  }
  
  // Exit code pour CI/CD
  const exitCode = stats.failedLevels > 0 ? 1 : 0;
  
  // Attendre un peu avant de quitter pour que Windows affiche tout
  setTimeout(() => {
    process.exit(exitCode);
  }, 500);
};

// Lancement si appelé directement
if (import.meta.url === `file://${process.argv[1]}`) {
  runGym().catch(error => {
    console.error(colorize('Runner crashed:', 'red'), error);
    process.exit(1);
  });
}