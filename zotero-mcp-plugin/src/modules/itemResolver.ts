/**
 * Resolve a Zotero item by key across ALL libraries.
 *
 * Item keys are unique per library, but the read tools historically looked only
 * in the personal library (`Zotero.Libraries.userLibraryID`), so items in a
 * group library returned "not found". This walks every library (personal first,
 * then each group) and returns the first match — making get_content,
 * get_item_details, fulltext, etc. work transparently on group-library items.
 *
 * Returns the item, or `false` to match `Zotero.Items.getByLibraryAndKey`'s
 * not-found contract (callers check `if (!item)`).
 */
export function getItemByKeyAnyLibrary(key: string): any {
  for (const library of Zotero.Libraries.getAll()) {
    const item = Zotero.Items.getByLibraryAndKey(library.libraryID, key);
    if (item) {
      return item;
    }
  }
  return false;
}
