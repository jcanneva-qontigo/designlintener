/**
 * Dynamic import wrapper that prevents TypeScript from compiling
 * import() to require() in CommonJS mode.
 * This is necessary for ESM-only packages like @octokit/rest, chalk v5+, and glob v11+.
 */
export async function dynamicImport(specifier: string): Promise<any> {
  return new Function('specifier', 'return import(specifier)')(specifier);
}
