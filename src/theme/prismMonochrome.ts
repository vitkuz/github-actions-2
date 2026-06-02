import type { PrismTheme } from 'prism-react-renderer';

export const monochromeTheme: PrismTheme = {
  plain: {
    color: '#0a0a0a',
    backgroundColor: '#fafafa',
  },
  styles: [
    {
      types: ['comment', 'prolog', 'doctype', 'cdata'],
      style: { color: '#9ca3af', fontStyle: 'italic' },
    },
    {
      types: ['punctuation'],
      style: { color: '#4b5563' },
    },
    {
      types: ['property', 'tag', 'boolean', 'number', 'constant', 'symbol'],
      style: { color: '#0a0a0a', fontWeight: 'bold' },
    },
    {
      types: ['selector', 'attr-name', 'string', 'char', 'builtin'],
      style: { color: '#4b5563' },
    },
    {
      types: ['operator', 'entity', 'url'],
      style: { color: '#6b7280' },
    },
    {
      types: ['atrule', 'attr-value', 'keyword', 'class-name'],
      style: { color: '#0a0a0a', fontWeight: 'bold' },
    },
    {
      types: ['function', 'deleted'],
      style: { color: '#0a0a0a' },
    },
    {
      types: ['regex', 'important', 'variable'],
      style: { color: '#374151' },
    },
    {
      types: ['important', 'bold'],
      style: { fontWeight: 'bold' },
    },
    {
      types: ['italic'],
      style: { fontStyle: 'italic' },
    },
    {
      types: ['inserted'],
      style: { color: '#4b5563' },
    },
  ],
};
