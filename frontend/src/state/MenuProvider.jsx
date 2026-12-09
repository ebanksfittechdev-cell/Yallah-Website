import { useEffect, useMemo, useReducer } from 'react'
import { EMPTY_MENU, MenuContext, menuReducer } from './contexts.js'
import { loadMenu, normalizeMenu } from '../lib/menuData.js'
import { buildSearchIndex, searchIndex } from '../lib/search.js'

/**
 * Holds the menu in state. On mount it loads the raw tables, normalizes them,
 * and exposes the result plus a few lookup helpers through useMenu().
 */
export function MenuProvider({ children }) {
  const [menu, dispatch] = useReducer(menuReducer, EMPTY_MENU)

  useEffect(() => {
    let cancelled = false
    dispatch({ type: 'loading' })
    loadMenu()
      .then(normalizeMenu)
      .then((normalized) => {
        if (!cancelled) dispatch({ type: 'loaded', menu: normalized })
      })
      .catch((error) => {
        console.error('Menu failed to load', error)
        if (!cancelled) dispatch({ type: 'failed', error })
      })
    return () => {
      cancelled = true
    }
  }, [])

  const value = useMemo(() => {
    const { sections, items, optionGroups } = menu
    const groupIds = (owner) => owner?.optionGroupIds ?? []
    const index = buildSearchIndex(menu)

    const getItem = (id) => items.byId[id]
    const getSection = (id) => sections.byId[id]
    return {
      ...menu,
      getItem,
      getSection,
      itemsIn: (sectionId) => (sections.byId[sectionId]?.itemIds ?? []).map(getItem),
      /** Section-wide option groups, e.g. bowl base and spicy. */
      sectionGroups: (sectionId) => groupIds(sections.byId[sectionId]).map((id) => optionGroups.byId[id]),
      /** Everything a customer can choose for an item: section groups first, then the item's own. */
      groupsFor: (itemId) => {
        const item = items.byId[itemId]
        if (!item) return []
        return [...groupIds(sections.byId[item.section]), ...groupIds(item)].map((id) => optionGroups.byId[id])
      },
      search: (query, limit) => searchIndex(index, query, limit),
    }
  }, [menu])

  return <MenuContext.Provider value={value}>{children}</MenuContext.Provider>
}
