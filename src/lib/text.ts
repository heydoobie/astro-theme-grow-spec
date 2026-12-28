const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function keepHyphens(text: string): string {
  return escape(text).replace(/(\S*\w-\w\S*)/g, '<span class="nw">$1</span>');
}
