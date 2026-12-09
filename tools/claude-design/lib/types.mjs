// Reads each component's summary and own props from the package's built types
// (dist/index.d.ts), and its section (the folder under src/components).
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, relative } from 'node:path';

const require = createRequire(import.meta.url);
const ts = require('typescript');

function sourceSections(componentsDir) {
  const sections = {};
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      const p = join(dir, name);
      if (statSync(p).isDirectory()) walk(p);
      else if (/\.tsx?$/.test(name) && !/\.(stories|test)\.tsx?$/.test(name)) {
        const src = readFileSync(p, 'utf8');
        for (const m of src.matchAll(/export\s+(?:const|function)\s+([A-Z][A-Za-z0-9]*)/g)) sections[m[1]] ??= relative(componentsDir, p).split('/')[0];
      }
    }
  };
  walk(componentsDir);
  return sections;
}

export function readComponentDocs(dtsPath, names, componentsDir) {
  const program = ts.createProgram([dtsPath], { allowJs: false, skipLibCheck: true, jsx: ts.JsxEmit.ReactJSX, moduleResolution: ts.ModuleResolutionKind.Bundler, module: ts.ModuleKind.ESNext });
  const checker = program.getTypeChecker();
  const sf = program.getSourceFile(dtsPath);
  const moduleSym = checker.getSymbolAtLocation(sf);
  const exportsList = moduleSym ? checker.getExportsOfModule(moduleSym) : [];
  const byName = new Map(exportsList.map((s) => [s.getName(), s]));
  const sections = sourceSections(componentsDir);
  const docs = {};
  for (const name of names) {
    let sym = byName.get(name);
    if (!sym) continue;
    if (sym.flags & ts.SymbolFlags.Alias) sym = checker.getAliasedSymbol(sym);
    const summary = ts.displayPartsToString(sym.getDocumentationComment(checker)).trim();
    const decl = sym.valueDeclaration ?? sym.declarations?.[0];
    const props = [];
    if (decl) {
      const type = checker.getTypeOfSymbolAtLocation(sym, decl);
      const sig = type.getCallSignatures()[0];
      const param = sig?.getParameters()[0];
      if (param) {
        const pType = checker.getTypeOfSymbolAtLocation(param, decl);
        for (const p of pType.getProperties()) {
          const pd = p.valueDeclaration ?? p.declarations?.[0];
          // Only the props this package declares, not every inherited HTML or Radix attribute.
          if (!pd || pd.getSourceFile().fileName !== dtsPath) continue;
          const t = checker.typeToString(checker.getTypeOfSymbolAtLocation(p, decl), undefined, ts.TypeFormatFlags.NoTruncation);
          props.push({
            name: p.getName(),
            type: t,
            optional: (p.flags & ts.SymbolFlags.Optional) !== 0,
            doc: ts.displayPartsToString(p.getDocumentationComment(checker)).trim(),
          });
        }
      }
    }
    docs[name] = { summary, props, section: sections[name] };
  }
  return docs;
}
