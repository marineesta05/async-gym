/**
 * ASYNC GYM - SYSTÈME DE NIVEAUX PROGRESSIFS
 * 
 * ⚠️  RÈGLES ANTI-IA STRICTES ⚠️
 * L'IA n'est pas autorisée pour générer du code de solution.
 * Elle est tolérée uniquement pour expliquer un message d'erreur ou reformuler l'énoncé.
 * Chaque niveau est paramétré par STUDENT_SEED - le copier-coller ne passera pas les tests.
 * 
 * Instructions :
 * 1. Lire le mini-cours (~17min par niveau)
 * 2. Implémenter les fonctions demandées
 * 3. Éviter les erreurs fréquentes listées
 * 4. Écrire la note de compréhension (notes/lvlNN.txt)
 * 5. Valider avec `npm run gym`
 */

const BASE_URL = 'http://localhost:3000/api';

// Utility pour simuler des délais dans les exemples
export const delay = (ms: number): Promise<void> => 
  new Promise(resolve => setTimeout(resolve, ms));

// Interface commune pour les items de l'API
export interface Item {
  id: string;
  title: string;
  type: string;
  category: string;
  year: number;
  rating: number;
  tags: string[];
  related: string[];
}

export interface ApiResponse<T = any> {
  data?: T;
  error?: string;
  status: number;
}

// =============================================================================
// NIVEAU 01 : DESTRUCTURING ET SPREAD (~17min)
// =============================================================================

export const L01_COURSE = `
**Destructuring et Spread Operator**

Le destructuring permet d'extraire facilement des valeurs d'objets/tableaux. 
Le spread operator (...) étale les éléments. Ces syntaxes ES6+ rendent le code 
plus lisible et concis.

Exemples :
\`\`\`ts
const {id, title} = item; // extraction
const newItem = {...item, rating: 5}; // clonage + modification
const [first, ...rest] = items; // array destructuring
\`\`\`

**Erreurs fréquentes :** Oublier les accolades, confusion entre spread et rest,
mutation accidentelle sans clonage.

**Objectif :** Implémenter extractItemInfo et mergeItemsData
`;

export const L01_extractItemInfo = (item: Item): { title: string; year: number; firstTag: string } => {
  // TODO: Utiliser destructuring pour extraire title, year et le premier tag
  // Retourner un objet avec ces valeurs (firstTag = premier élément de tags ou 'unknown')
  const {title, year, tags} = item;
  const [firstTag = 'unknown'] = tags;  
  return { title, year, firstTag };

};

export const L01_mergeItemsData = (items: Item[], updates: Partial<Item>[]): Item[] => {
  // TODO: Pour chaque item, appliquer les updates correspondantes (même index) avec spread
  // Si pas d'update à cet index, garder l'item original
  return items.map((item, index) => {
    const update = updates[index];
    return update ? { ...item, ...update } : item;
  });
  
};

// =============================================================================
// NIVEAU 02 : MAP/SET ET IMMUTABILITÉ (~17min)
// =============================================================================

export const L02_COURSE = `
**Map/Set et Programmation Immutable**

Map stocke des paires clé-valeur (any type), Set des valeurs uniques.
L'immutabilité évite les bugs de mutation. Toujours créer de nouveaux objets
plutôt que modifier l'existant.

Exemples :
\`\`\`ts
const seen = new Set();
const cache = new Map<string, Item>();
const newItems = items.map(item => ({...item, processed: true}));
\`\`\`

**Erreurs fréquentes :** Utiliser [] au lieu de Set, oublier .has(), .get(),
muter directement les objets.

**Objectif :** Implémenter deduplicateItems et createItemIndex
`;

export const L02_deduplicateItems = (items: Item[]): Item[] => {
  // TODO: Retourner items sans doublons (basé sur l'id)
  // Utiliser Set pour tracker les IDs vus
  const IDsVus = new Set<string>();
  return items.filter(item => {
    if (IDsVus.has(item.id)) {
      return false;
    } else {
      IDsVus.add(item.id);
      return true;
    }
  });
};

export const L02_createItemIndex = (items: Item[]): Map<string, Item[]> => {
  // TODO: Créer une Map où chaque clé est une catégorie
  // et chaque valeur est un array des items de cette catégorie
  const cat = new Map<string, Item[]>();
  items.forEach(item => {
    if (!cat.has(item.category)) {
      cat.set(item.category, []);
    }
    cat.get(item.category)!.push(item);
  });
  return cat;
};

// =============================================================================
// NIVEAU 03 : TEMPLATE LITERALS ET CLOSURES (~17min)
// =============================================================================

export const L03_COURSE = `
**Template Literals et Closures**

Template literals permettent l'interpolation avec \`\${}\`. Les closures 
capturent des variables du scope parent, créant des fonctions "personnalisées".

Exemples :
\`\`\`ts
const url = \`/api/item/\${id}\`;
const createFormatter = (prefix: string) => (value: string) => \`\${prefix}: \${value}\`;
\`\`\`

**Erreurs fréquentes :** Utiliser '' au lieu de \`\`, ne pas comprendre 
la capture de variables, fuites mémoire avec closures.

**Objectif :** Implémenter createUrlBuilder et createItemFormatter
`;

export const L03_createUrlBuilder = (baseUrl: string): ((endpoint: string, params?: Record<string, string>) => string) => {
  // TODO: Retourner une fonction qui prend un endpoint et params optionnels
  // et construit l'URL complète avec template literals
  // Ex: builder('/search', {q: 'matrix'}) => 'http://localhost:3000/api/search?q=matrix'
  throw new Error('L03_createUrlBuilder not implemented');
};

export const L03_createItemFormatter = (template: string): ((item: Item) => string) => {
  // TODO: Retourner une fonction qui formate un Item selon le template
  // template peut contenir ${title}, ${year}, ${rating}, etc.
  // Ex: formatter('${title} (${year})') appliqué sur un item => 'Matrix (1999)'
  throw new Error('L03_createItemFormatter not implemented');
};

// =============================================================================
// NIVEAU 04 : THIS, BIND, CALL, APPLY (~17min)  
// =============================================================================

export const L04_COURSE = `
**Contexte this et méthodes bind/call/apply**

'this' dépend du contexte d'appel. bind() crée une nouvelle fonction avec 
un this fixé, call/apply exécutent immédiatement avec un this spécifié.

Exemples :
\`\`\`ts
const obj = { name: 'test', getName() { return this.name; }};
const getName = obj.getName.bind(obj);
obj.getName.call({name: 'other'}); // 'other'
\`\`\`

**Erreurs fréquentes :** Perdre le contexte dans callbacks, confusion entre
bind/call/apply, this undefined en mode strict.

**Objectif :** Implémenter ItemProcessor class et bindMethods
`;

export class L04_ItemProcessor {
  constructor(private prefix: string) {}
  
  processTitle(item: Item): string {
    // TODO: Retourner `${this.prefix}: ${item.title}`
    throw new Error('L04_ItemProcessor.processTitle not implemented');
  }
  
  processMultiple(items: Item[]): string[] {
    // TODO: Utiliser map avec this.processTitle
    // Attention : le contexte this doit être préservé
    throw new Error('L04_ItemProcessor.processMultiple not implemented');
  }
}

export const L04_bindMethods = (processor: L04_ItemProcessor, methodNames: string[]): Record<string, any> => {
  // TODO: Retourner un objet où chaque méthode spécifiée est bindée
  // Ex: bindMethods(proc, ['processTitle']) => { processTitle: func }
  throw new Error('L04_bindMethods not implemented');
};

// =============================================================================
// NIVEAU 05 : EVENT LOOP ET MICROTASKS (~17min)
// =============================================================================

export const L05_COURSE = `
**Event Loop : Microtasks vs Macrotasks**

L'event loop traite d'abord toutes les microtasks (Promise.resolve, queueMicrotask)
puis une macrotask (setTimeout, setInterval). Comprendre cet ordre est crucial
pour le debugging.

Exemples :
\`\`\`ts
setTimeout(() => console.log('macro'), 0);
Promise.resolve().then(() => console.log('micro'));
// Sortie: 'micro' puis 'macro'
\`\`\`

**Erreurs fréquentes :** Mauvais ordre d'exécution, attendre qu'un setTimeout 
s'exécute avant les Promises.

**Objectif :** Implémenter orderOfExecution et createMicrotaskChain
`;

export const L05_orderOfExecution = (): Promise<string[]> => {
  // TODO: Retourner une Promise qui résout avec l'ordre d'exécution de :
  // 1. 'sync' (synchrone)
  // 2. 'micro1' (Promise.resolve().then)  
  // 3. 'micro2' (queueMicrotask)
  // 4. 'macro' (setTimeout 0)
  // Capturer l'ordre réel dans un array et le retourner
  throw new Error('L05_orderOfExecution not implemented');
};

export const L05_createMicrotaskChain = (values: string[]): Promise<string[]> => {
  // TODO: Créer une chaîne de microtasks qui traite chaque valeur
  // Chaque valeur doit être traitée dans une microtask séparée
  // Retourner Promise qui résout avec toutes les valeurs traitées
  throw new Error('L05_createMicrotaskChain not implemented');
};

// =============================================================================
// NIVEAU 06 : PROMISES ET ASYNC/AWAIT (~17min)
// =============================================================================

export const L06_COURSE = `
**Promises et async/await**

Promise représente une valeur future (pending/fulfilled/rejected).
async/await simplifie l'écriture de code asynchrone séquentiel.

Exemples :
\`\`\`ts
const fetchData = async (): Promise<Data> => {
  const response = await fetch('/api/data');
  return response.json();
};
\`\`\`

**Erreurs fréquentes :** Oublier await, ne pas gérer les rejections,
mélanger callbacks et Promises.

**Objectif :** Implémenter fetchItem et fetchItemsSequentially  
`;

export const L06_fetchItem = async (id: string): Promise<ApiResponse<Item>> => {
  // TODO: Faire un fetch vers /api/item/:id
  // Retourner ApiResponse avec data ou error selon le status
  // Gérer les cas 404, 503 et erreurs réseau
  throw new Error('L06_fetchItem not implemented');
};

export const L06_fetchItemsSequentially = async (ids: string[]): Promise<ApiResponse<Item>[]> => {
  // TODO: Récupérer chaque item un par un (pas en parallèle)
  // Retourner array d'ApiResponse (même si erreur sur certains)
  throw new Error('L06_fetchItemsSequentially not implemented');
};

// =============================================================================
// NIVEAU 07 : PROMISE.ALL ET GESTION D'ERREURS (~17min)
// =============================================================================

export const L07_COURSE = `
**Promise.all et gestion d'erreurs parallèles**

Promise.all lance toutes les Promises en parallèle. Si une seule fail,
tout s'arrête. Pour récupérer les succès partiels, utiliser allSettled.

Exemples :
\`\`\`ts
const results = await Promise.allSettled(promises);
results.forEach(r => r.status === 'fulfilled' ? r.value : r.reason);
\`\`\`

**Erreurs fréquentes :** Utiliser all() quand on veut allSettled(),
ne pas différencier les erreurs réseau des erreurs API.

**Objectif :** Implémenter fetchItemsParallel et fetchWithPartialSuccess
`;

export const L07_fetchItemsParallel = async (ids: string[]): Promise<ApiResponse<Item>[]> => {
  // TODO: Lancer tous les fetchs en parallèle avec Promise.all
  // Si une promise fail, toute l'opération fail
  // Sinon retourner array des résultats
  throw new Error('L07_fetchItemsParallel not implemented');
};

export const L07_fetchWithPartialSuccess = async (ids: string[]): Promise<{
  successes: Item[];
  errors: Array<{ id: string; error: string }>;
}> => {
  // TODO: Utiliser Promise.allSettled pour récupérer succès ET échecs
  // Séparer les résultats en successes et errors
  throw new Error('L07_fetchWithPartialSuccess not implemented');
};

// =============================================================================
// NIVEAU 08 : CONCURRENCE BORNÉE (~17min)
// =============================================================================

export const L08_COURSE = `
**Concurrence bornée et préservation d'ordre**

Limiter le nombre d'opérations simultanées pour éviter de surcharger les APIs.
Préserver l'ordre original des résultats même avec traitement parallèle.

Exemples :
\`\`\`ts
const processBatch = async (items, batchSize) => {
  const results = [];
  for (let i = 0; i < items.length; i += batchSize) {
    const batch = items.slice(i, i + batchSize);
    results.push(...await Promise.all(batch.map(process)));
  }
  return results;
};
\`\`\`

**Erreurs fréquentes :** Perdre l'ordre, ne pas limiter la concurrence,
complexité O(n²) avec concat répétés.

**Objectif :** Implémenter fetchItemsConcurrencyLimited
`;

export const L08_fetchItemsConcurrencyLimited = async (
  ids: string[], 
  concurrency: number = 3
): Promise<ApiResponse<Item>[]> => {
  // TODO: Récupérer les items par batch de taille 'concurrency'
  // Préserver l'ordre original des résultats
  // Traiter chaque batch en parallèle, mais les batchs de manière séquentielle  
  throw new Error('L08_fetchItemsConcurrencyLimited not implemented');
};

// =============================================================================
// NIVEAU 09 : RETRY AVEC BACKOFF (~17min)
// =============================================================================

export const L09_COURSE = `
**Retry avec exponential backoff et jitter**

Les APIs peuvent être temporairement indisponibles (503). Un bon retry
utilise délais croissants (backoff) + aléatoire (jitter) pour éviter
l'effet "thundering herd".

Formule : delay = baseDelay * (2 ^ attempt) + random(0, jitter)

Exemples :
\`\`\`ts
const retry = async (fn, maxAttempts = 3) => {
  for (let i = 0; i < maxAttempts; i++) {
    try { return await fn(); }
    catch (err) { if (i === maxAttempts-1) throw err; await delay(100 * (2**i)); }
  }
};
\`\`\`

**Erreurs fréquentes :** Retry sur toutes les erreurs (même 4xx),
pas de jitter, délais trop courts.

**Objectif :** Implémenter fetchItemWithRetry
`;

export const L09_fetchItemWithRetry = async (
  id: string,
  maxAttempts: number = 3,
  baseDelayMs: number = 100
): Promise<ApiResponse<Item>> => {
  // TODO: Implémenter retry avec exponential backoff + jitter
  // Retry seulement sur 503 et erreurs réseau, pas sur 404/400
  // Formula: delay = baseDelayMs * (2 ** attempt) + Math.random() * 100
  throw new Error('L09_fetchItemWithRetry not implemented');
};

// =============================================================================
// NIVEAU 10 : TIMEOUT ET ABORTCONTROLLER (~17min)
// =============================================================================

export const L10_COURSE = `
**Timeout et AbortController**

AbortController permet d'annuler des opérations async (fetch, setTimeout).
Essential pour UX (annuler recherche) et éviter les fuites de ressources.

Exemples :
\`\`\`ts
const controller = new AbortController();
setTimeout(() => controller.abort(), 5000);
fetch(url, { signal: controller.signal });
\`\`\`

**Erreurs fréquentes :** Oublier de cleanup les AbortController,
ne pas propager le signal, confondre timeout et abort.

**Objectif :** Implémenter fetchItemWithTimeout et fetchItemsWithAbort
`;

export const L10_fetchItemWithTimeout = async (
  id: string,
  timeoutMs: number = 2000
): Promise<ApiResponse<Item>> => {
  // TODO: Fetch avec timeout automatique
  // Si dépasse timeoutMs, abort et retourner erreur timeout
  // Utiliser AbortController + Promise.race ou setTimeout
  throw new Error('L10_fetchItemWithTimeout not implemented');
};

export const L10_fetchItemsWithAbort = (
  ids: string[]
): { promise: Promise<ApiResponse<Item>[]>; abort: () => void } => {
  // TODO: Retourner objet avec promise + fonction abort
  // La fonction abort doit annuler tous les fetchs en cours
  // Promise doit rejeter avec 'AbortError' si aborted
  throw new Error('L10_fetchItemsWithAbort not implemented');
};

// =============================================================================
// NIVEAU 11 : CACHE TTL AVEC CLOSURE (~17min)
// =============================================================================

export const L11_COURSE = `
**Cache TTL avec closure et Map**

Cache Time-To-Live évite les appels API répétés. Utiliser closure + Map
pour encapsuler l'état. Nettoyer automatiquement les entrées expirées.

Exemples :
\`\`\`ts
const createCache = (ttlMs) => {
  const cache = new Map();
  return {
    get: (key) => { const entry = cache.get(key); return entry?.expires > Date.now() ? entry.value : undefined; },
    set: (key, value) => cache.set(key, { value, expires: Date.now() + ttlMs })
  };
};
\`\`\`

**Erreurs fréquentes :** Ne pas vérifier expiration, fuites mémoire,
clock drift sur TTL.

**Objectif :** Implémenter createItemCache
`;

export const L11_createItemCache = (ttlMs: number = 5000) => {
  // TODO: Retourner objet avec get, set, clear, size méthodes
  // get: récupère si pas expiré, undefined sinon  
  // set: stocke avec timestamp d'expiration
  // clear: nettoie les entrées expirées
  // size: nombre d'entrées valides (non expirées)
  throw new Error('L11_createItemCache not implemented');
};

// =============================================================================
// NIVEAU 12 : MÉMOÏSATION ASYNC (~17min)
// =============================================================================

export const L12_COURSE = `
**Mémoïsation de fonctions asynchrones**

Mémoïser = mettre en cache les résultats de fonction. Pour les fonctions async,
attention aux Promises en cours pour éviter les appels multiples simultanés.

Exemples :
\`\`\`ts
const memoizeAsync = (fn) => {
  const cache = new Map();
  return async (...args) => {
    const key = JSON.stringify(args);
    if (!cache.has(key)) cache.set(key, fn(...args));
    return cache.get(key);
  };
};
\`\`\`

**Erreurs fréquentes :** Mémoïser la Promise pas le résultat,
serialization key conflicts, pas de cleanup.

**Objectif :** Implémenter createMemoizedFetcher
`;

export const L12_createMemoizedFetcher = <T>(
  fetchFn: (key: string) => Promise<T>,
  ttlMs: number = 10000
) => {
  // TODO: Retourner fonction mémoïsée qui :
  // 1. Cache les Promises pour éviter appels simultanés
  // 2. Cache les résultats avec TTL
  // 3. Gère les erreurs sans les mémoïser
  // 4. Expose une méthode clear() pour vider le cache
  throw new Error('L12_createMemoizedFetcher not implemented');
};

// =============================================================================
// NIVEAU 13 : TYPE GUARDS ET ASSERTION (~17min)
// =============================================================================

export const L13_COURSE = `
**Type Guards et Assertion Functions**

TypeScript ne peut pas toujours inférer les types. Les type guards 
(is keyword) et assertions permettent d'affiner les types à runtime.

Exemples :
\`\`\`ts
const isString = (x: unknown): x is string => typeof x === 'string';
const assertIsArray = (x: unknown): asserts x is any[] => { 
  if (!Array.isArray(x)) throw new Error('Not array'); 
};
\`\`\`

**Erreurs fréquentes :** Type guards qui ne matchent pas la runtime,
utiliser 'as' au lieu de guards, assertions sans vérification.

**Objectif :** Implémenter isValidItem et assertValidApiResponse
`;

export const L13_isValidItem = (obj: unknown): obj is Item => {
  // TODO: Vérifier que obj a toutes les propriétés d'Item avec bons types
  // id: string, title: string, type: string, category: string
  // year: number, rating: number, tags: string[], related: string[]
  throw new Error('L13_isValidItem not implemented');
};

export const L13_assertValidApiResponse = (obj: unknown): asserts obj is ApiResponse<Item> => {
  // TODO: Fonction assertion qui throw si obj n'est pas ApiResponse<Item>
  // Vérifier status: number, data optionnel (Item si présent), error optionnel (string)
  throw new Error('L13_assertValidApiResponse not implemented');
};

// =============================================================================
// NIVEAU 14 : GENERICS AVANCÉS (~17min)
// =============================================================================

export const L14_COURSE = `
**Generics avancés et contraintes**

Les generics permettent des fonctions réutilisables avec type safety.
Les contraintes (extends) limitent les types acceptés.

Exemples :
\`\`\`ts
const pluck = <T, K extends keyof T>(obj: T, key: K): T[K] => obj[key];
const filterBy = <T extends {id: string}>(items: T[], predicate: (item: T) => boolean) => items.filter(predicate);
\`\`\`

**Erreurs fréquentes :** Generics trop permissifs, constraints manquantes,
inférence de type incorrecte.

**Objectif :** Implémenter createFilterer et createMapper
`;

export const L14_createFilterer = <T>() => {
  // TODO: Retourner objet avec méthodes chainables :
  // - where: (predicate: (item: T) => boolean) => FilterBuilder<T>  
  // - and: (predicate: (item: T) => boolean) => FilterBuilder<T>
  // - execute: (items: T[]) => T[]
  // Permet usage: createFilterer<Item>().where(i => i.year > 2000).and(i => i.rating > 8).execute(items)
  throw new Error('L14_createFilterer not implemented');
};

export const L14_createMapper = <TInput, TOutput>(
  mappingFn: (input: TInput) => TOutput
) => {
  // TODO: Retourner fonction qui map array de TInput vers TOutput
  // avec gestion d'erreurs : si mappingFn throw, inclure l'erreur dans résultat
  // Type de retour: Array<{success: true, value: TOutput} | {success: false, error: string, input: TInput}>
  throw new Error('L14_createMapper not implemented');
};

// =============================================================================
// NIVEAU 15 : RESULT TYPE ET ERROR HANDLING (~17min)
// =============================================================================

export const L15_COURSE = `
**Result Type pour gestion d'erreur fonctionnelle**

Au lieu de throw/catch, utiliser Result<T, E> pour expliciter succès/échec.
Pattern populaire en Rust, évite les exceptions non gérées.

Exemples :
\`\`\`ts
type Result<T, E> = { success: true; value: T } | { success: false; error: E };
const divide = (a: number, b: number): Result<number, string> =>
  b === 0 ? { success: false, error: 'Division by zero' } : { success: true, value: a / b };
\`\`\`

**Erreurs fréquentes :** Oublier de checker success, mixing Results et exceptions,
types d'erreur trop génériques.

**Objectif :** Implémenter Result utilities
`;

export type Result<T, E = string> = 
  | { success: true; value: T }
  | { success: false; error: E };

export const L15_createResultUtils = () => {
  // TODO: Implémenter utilities pour Result :
  // - ok: <T>(value: T) => Result<T, never>
  // - err: <E>(error: E) => Result<never, E>  
  // - map: <T, U, E>(result: Result<T, E>, fn: (value: T) => U) => Result<U, E>
  // - flatMap: <T, U, E>(result: Result<T, E>, fn: (value: T) => Result<U, E>) => Result<U, E>
  // - isOk: <T, E>(result: Result<T, E>) => result is {success: true; value: T}
  throw new Error('L15_createResultUtils not implemented');
};

// =============================================================================
// NIVEAU 16 : DISCRIMINATED UNIONS (~17min)
// =============================================================================

export const L16_COURSE = `
**Discriminated Unions pour State Machines**

Union types avec champ discriminant permettent de modéliser états mutuellement 
exclusifs. TypeScript peut narrowing automatiquement selon le discriminant.

Exemples :
\`\`\`ts
type LoadingState = 
  | { status: 'idle' }
  | { status: 'loading'; startTime: number }
  | { status: 'success'; data: any }
  | { status: 'error'; error: string };
\`\`\`

**Erreurs fréquentes :** Discriminant non unique, switch sans default,
états impossibles pas éliminés par types.

**Objectif :** Implémenter FetchState et createStateMachine
`;

export type L16_FetchState<T> =
  | { status: 'idle' }
  | { status: 'loading'; startTime: number; abortController: AbortController }
  | { status: 'success'; data: T; duration: number }
  | { status: 'error'; error: string; retryCount: number };

export const L16_createStateMachine = <T>() => {
  // TODO: Retourner objet avec :
  // - state: FetchState<T> (commence à 'idle')
  // - dispatch: fonction qui prend action et update state
  // Actions possibles : 'START_LOADING' | 'SUCCESS' | 'ERROR' | 'RESET'
  // - getState: () => FetchState<T>
  // - subscribe: (callback: (state: FetchState<T>) => void) => unsubscribe function
  throw new Error('L16_createStateMachine not implemented');
};

// =============================================================================
// NIVEAU 17 : OPTIONAL CHAINING ET NULL SAFETY (~17min)
// =============================================================================

export const L17_COURSE = `
**Optional Chaining et Null Safety**

?. évite les erreurs sur propriétés undefined/null. ?? (nullish coalescing)
fournit valeur par défaut seulement pour null/undefined.

Exemples :
\`\`\`ts
const title = item?.details?.title ?? 'Unknown';
const count = items?.length ?? 0;
items?.forEach?.(processItem); // méthode peut être undefined
\`\`\`

**Erreurs fréquentes :** Confondre ?? et ||, chaîner inutilement,
ne pas différencier undefined et null.

**Objectif :** Implémenter safeNavigator et createNullSafeParser
`;

export const L17_safeNavigator = <T>(obj: T) => {
  // TODO: Retourner objet avec méthodes chainables pour navigation sûre :
  // - get: <K extends keyof T>(key: K) => SafeNavigator<T[K] | undefined>
  // - default: (defaultValue: any) => any (retourne defaultValue si undefined/null)
  // - map: <U>(fn: (value: T) => U) => SafeNavigator<U | undefined>
  // - value: propriété qui retourne la valeur actuelle
  throw new Error('L17_safeNavigator not implemented');
};

export const L17_createNullSafeParser = () => {
  // TODO: Parser qui gère undefined/null gracieusement :
  // - parseString: (value: unknown, defaultValue?: string) => string
  // - parseNumber: (value: unknown, defaultValue?: number) => number  
  // - parseArray: <T>(value: unknown, defaultValue?: T[]) => T[]
  // - parseObject: <T>(value: unknown, defaultValue?: T) => T
  throw new Error('L17_createNullSafeParser not implemented');
};

// =============================================================================
// NIVEAU 18 : DEBOUNCE ET THROTTLE (~17min)
// =============================================================================

export const L18_COURSE = `
**Debounce et Throttle pour Performance**

Debounce = exécute après silence de X ms. Throttle = exécute max 1 fois par X ms.
Utile pour search-as-you-type, scroll handlers, resize events.

Exemples :
\`\`\`ts
const debounce = (fn, delay) => { let timer; return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), delay); }; };
const throttle = (fn, delay) => { let last = 0; return (...args) => { const now = Date.now(); if (now - last >= delay) { last = now; fn(...args); } }; };
\`\`\`

**Erreurs fréquentes :** Confondre debounce/throttle, fuites avec timers,
this context perdu.

**Objectif :** Implémenter createDebouncer et createThrottler
`;

export const L18_createDebouncer = <TArgs extends any[]>(
  fn: (...args: TArgs) => void | Promise<void>,
  delayMs: number
) => {
  // TODO: Retourner objet avec :
  // - execute: (...args: TArgs) => void (lance fn après delayMs de silence)
  // - cancel: () => void (annule l'exécution en attente)
  // - flush: () => void (exécute immédiatement si en attente)
  // - pending: boolean (true si exécution en attente)
  throw new Error('L18_createDebouncer not implemented');
};

export const L18_createThrottler = <TArgs extends any[]>(
  fn: (...args: TArgs) => void | Promise<void>,
  intervalMs: number
) => {
  // TODO: Retourner objet avec :
  // - execute: (...args: TArgs) => void (max 1 fois par intervalMs)
  // - reset: () => void (reset le timer pour permettre exécution immédiate)
  // - canExecute: boolean (true si peut exécuter maintenant)
  throw new Error('L18_createThrottler not implemented');
};

// =============================================================================
// NIVEAU 19 : PIPELINE FONCTIONNELLE (~17min)
// =============================================================================

export const L19_COURSE = `
**Pipelines fonctionnelles et Composition**

Composer des fonctions pour créer des transformations complexes lisibles.
pipe() applique fonctions de gauche à droite, compose() de droite à gauche.

Exemples :
\`\`\`ts
const pipe = (value, ...fns) => fns.reduce((acc, fn) => fn(acc), value);
const compose = (...fns) => (value) => fns.reduceRight((acc, fn) => fn(acc), value);
\`\`\`

**Erreurs fréquentes :** Ordre wrong dans compose, side effects dans pure functions,
types incompatibles dans chaîne.

**Objectif :** Implémenter createPipeline et chainableOperations
`;

export const L19_createPipeline = () => {
  // TODO: Retourner objet avec méthodes chainables pour transformer données :
  // - from: <T>(data: T[]) => Pipeline<T>
  // - filter: (predicate: (item: T) => boolean) => Pipeline<T>
  // - map: <U>(transform: (item: T) => U) => Pipeline<U>  
  // - reduce: <U>(reducer: (acc: U, item: T) => U, initial: U) => U
  // - sort: (compareFn?: (a: T, b: T) => number) => Pipeline<T>
  // - take: (count: number) => Pipeline<T>
  // - execute: () => T[] (retourne résultat final)
  throw new Error('L19_createPipeline not implemented');
};

// =============================================================================
// NIVEAU 20 : MÉTRIQUES ET MONITORING (~17min)
// =============================================================================

export const L20_COURSE = `
**Métriques et Monitoring de Performance**

Instrumenter le code pour mesurer performance, compteurs, timings.
Utiliser Performance API, créer des dashboards simples.

Exemples :
\`\`\`ts
const timer = performance.now();
await operation();
const duration = performance.now() - timer;
metrics.timing('operation.duration', duration);
\`\`\`

**Erreurs fréquentes :** Metrics blocking, trop de granularité,
pas de sampling pour haute fréquence.

**Objectif :** Implémenter createMetrics
`;

export const L20_createMetrics = () => {
  // TODO: Retourner objet avec :
  // - counter: (name: string, value?: number) => void (incrémente compteur)
  // - timing: (name: string, duration: number) => void (enregistre durée)  
  // - gauge: (name: string, value: number) => void (valeur actuelle)
  // - histogram: (name: string, value: number) => void (distribution)
  // - getMetrics: () => object avec toutes les métriques
  // - reset: () => void (remet à zéro)
  // - createTimer: (name: string) => {end: () => void} (helper pour timing)
  throw new Error('L20_createMetrics not implemented');
};

// =============================================================================
// NIVEAUX BONUS 21-25+ : CONCEPTS AVANCÉS
// =============================================================================

// NIVEAU 21 : ITERATORS ET GENERATORS (~17min)
export const L21_COURSE = `
**Iterators et Generators**

Generators permettent lazy evaluation et contrôle du flux. yield produit valeurs
à la demande. Utile pour large datasets, streaming, pagination.

Exemples :
\`\`\`ts
function* fibonacci() { let [a, b] = [0, 1]; while (true) { yield a; [a, b] = [b, a + b]; } }
const createBatchIterator = function*(items, batchSize) { for (let i = 0; i < items.length; i += batchSize) yield items.slice(i, i + batchSize); };
\`\`\`

**Erreurs fréquentes :** Infinite loops sans break, consuming generator plusieurs fois,
yield vs return confusion.
`;

export const L21_createPaginatedFetcher = function*(
  baseUrl: string,
  pageSize: number = 10
): Generator<Promise<Item[]>, void, unknown> {
  // TODO: Generator qui yield des Promises pour chaque page
  // Commence page 1, continue tant qu'il y a des résultats
  // Chaque yield = Promise<Item[]> pour une page
  throw new Error('L21_createPaginatedFetcher not implemented');
};

// NIVEAU 22 : LRU CACHE (~17min)
export const L22_COURSE = `
**LRU Cache (Least Recently Used)**

Cache avec taille limitée qui évince les éléments les moins récemment utilisés.
Utilise Map pour O(1) access + doubly-linked list pour O(1) eviction.

**Erreurs fréquentes :** Complexité O(n) pour eviction, ne pas update order sur get,
off-by-one sur capacity.
`;

export const L22_createLRUCache = <K, V>(maxSize: number) => {
  // TODO: Implémenter LRU cache avec :
  // - get: (key: K) => V | undefined (et move to front)
  // - set: (key: K, value: V) => void (éviction si > maxSize)
  // - delete: (key: K) => boolean
  // - clear: () => void  
  // - size: number property
  // - entries: () => Iterator<[K, V]> (ordre LRU)
  throw new Error('L22_createLRUCache not implemented');
};

// NIVEAU 23 : CIRCUIT BREAKER (~17min)
export const L23_COURSE = `
**Circuit Breaker Pattern**

Évite cascade failures en "cassant le circuit" vers service défaillant.
États: CLOSED (normal), OPEN (bloqué), HALF_OPEN (test).

**Erreurs fréquentes :** Seuils mal calibrés, pas de timeout recovery,
toutes erreurs triggent opening.
`;

export const L23_createCircuitBreaker = <T extends any[], R>(
  fn: (...args: T) => Promise<R>,
  options: { threshold: number; timeout: number; resetTimeout: number }
) => {
  // TODO: Wrapper fn avec circuit breaker logic
  // Track failures, state transitions, automatic recovery
  throw new Error('L23_createCircuitBreaker not implemented');
};

// NIVEAU 24 : RATE LIMITER (~17min)  
export const L24_COURSE = `
**Rate Limiter - Token Bucket**

Limite nombre d'opérations par unité temps. Token bucket = capacité fixe,
refill périodique, consume tokens pour opérations.

**Erreurs fréquentes :** Drift temporel, burst non contrôlé, fairness issues.
`;

export const L24_createRateLimiter = (capacity: number, refillRate: number) => {
  // TODO: Implémenter token bucket rate limiter :
  // - tryAcquire: (tokens?: number) => boolean
  // - waitForTokens: (tokens?: number) => Promise<void>
  // - getAvailableTokens: () => number
  // - reset: () => void
  throw new Error('L24_createRateLimiter not implemented');
};

// NIVEAU 25 : EVENT EMITTER (~17min)
export const L25_COURSE = `
**Event Emitter Pattern**

Publisher-subscriber pour découplage. Listeners async, error handling,
memory leaks prevention.

**Erreurs fréquentes :** Listeners non cleaned up, error propagation,
max listeners warning ignored.
`;

export const L25_createEventEmitter = <TEvents extends Record<string, any[]>>() => {
  // TODO: Type-safe event emitter :
  // - on: <K extends keyof TEvents>(event: K, listener: (...args: TEvents[K]) => void) => unsubscribe
  // - emit: <K extends keyof TEvents>(event: K, ...args: TEvents[K]) => void
  // - once: <K extends keyof TEvents>(event: K, listener: (...args: TEvents[K]) => void) => void
  // - removeAllListeners: (event?: keyof TEvents) => void
  // - listenerCount: (event: keyof TEvents) => number
  throw new Error('L25_createEventEmitter not implemented');
};

// =============================================================================
// EXPORTS POUR LE RUNNER
// =============================================================================

export const ALL_LEVELS = [
  'L01', 'L02', 'L03', 'L04', 'L05', 'L06', 'L07', 'L08', 'L09', 'L10',
  'L11', 'L12', 'L13', 'L14', 'L15', 'L16', 'L17', 'L18', 'L19', 'L20',
  'L21', 'L22', 'L23', 'L24', 'L25'
] as const;

export type Level = typeof ALL_LEVELS[number];

export const LEVEL_CATEGORIES = {
  'Bases & Parallélisme (8pts)': ['L01', 'L02', 'L03', 'L04', 'L05', 'L06', 'L07', 'L08'],
  'Résilience & Cache (6pts)': ['L09', 'L10', 'L11', 'L12'], 
  'TypeScript Avancé (4pts)': ['L13', 'L14', 'L15', 'L16', 'L17'],
  'Fonctionnel & Metrics (2pts)': ['L18', 'L19', 'L20'],
  'Concepts Avancés (Bonus)': ['L21', 'L22', 'L23', 'L24', 'L25']
} as const;