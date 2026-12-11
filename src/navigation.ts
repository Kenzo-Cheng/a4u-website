import { getPermalink } from './utils/permalinks';

export const headerData = {
  links: [
    { text: 'サービス', href: getPermalink('/#services') },
    { text: '対応領域', href: getPermalink('/#areas') },
    { text: '実績', href: getPermalink('/#works') },
    { text: '会社概要', href: getPermalink('/#company') },
    { text: 'お問い合わせ', href: getPermalink('/#contact') },
  ],
  actions: [{ text: 'お問い合わせ', href: 'mailto:xiaomu4u@muse.ai' }],
};

export const footerData = {
  links: [
    {
      title: 'メニュー',
      links: [
        { text: 'サービス', href: getPermalink('/#services') },
        { text: '対応領域', href: getPermalink('/#areas') },
        { text: '実績', href: getPermalink('/#works') },
        { text: '会社概要', href: getPermalink('/#company') },
        { text: 'お問い合わせ', href: getPermalink('/#contact') },
      ],
    },
  ],
  secondaryLinks: [],
  socialLinks: [],
  footNote: `© A4Uコンサルティング株式会社`,
};
