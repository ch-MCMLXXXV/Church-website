// The admin sidebar. Pages and settings appear as single items (no "create
// new" button), so an editor can't accidentally make a second Home Page.
export const structure = (S) =>
  S.list()
    .title('Mt. Lovely Website')
    .items([
      S.listItem()
        .title('Upcoming & Past Events')
        .schemaType('event')
        .child(
          S.documentTypeList('event')
            .title('Events')
            .defaultOrdering([{ field: 'start', direction: 'desc' }]),
        ),
      S.listItem()
        .title('Sermons')
        .schemaType('sermon')
        .child(
          S.documentTypeList('sermon')
            .title('Sermons')
            .defaultOrdering([{ field: 'date', direction: 'desc' }]),
        ),
      S.divider(),
      singleton(S, 'siteSettings', 'Church Info & Service Times'),
      singleton(S, 'homePage', 'Home Page'),
      singleton(S, 'aboutPage', 'About Page'),
    ]);

function singleton(S, type, title) {
  return S.listItem()
    .title(title)
    .id(type)
    .schemaType(type)
    .child(S.document().schemaType(type).documentId(type).title(title));
}
