const subscriptMap: Record<string, string> = {
  '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄',
  '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉'
};

export function formatFormula(formula: string): string {
  // Replace digits with subscripts ONLY if they follow a letter or a closing parenthesis
  return formula.replace(/([a-zA-Z\)])(\d+)/g, (match, p1, p2) => {
    return p1 + p2.split('').map((d: string) => subscriptMap[d]).join('');
  });
}
