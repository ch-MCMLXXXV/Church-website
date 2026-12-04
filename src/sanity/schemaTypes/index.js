import { siteSettings } from './siteSettings';
import { homePage, aboutPage, richText } from './pages';
import { event } from './event';
import { sermon } from './sermon';

export const singletonTypes = ['siteSettings', 'homePage', 'aboutPage'];

export const schemaTypes = [richText, siteSettings, homePage, aboutPage, event, sermon];
