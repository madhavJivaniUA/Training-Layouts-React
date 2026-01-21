import type { PageIdType } from '../lib/types'
import { _01, _02, _03, _04, _05, _06, _07, _08,_09, _10,_11, _12,_13,_14,_15,_16,_17  } from './pages'

export const Display = ({ pageId }: { pageId: PageIdType }) => {
  return (
    <>
      {pageId === 1 && <_01 />}
      {pageId === 2 && <_02 />}
      {pageId === 3 && <_03 />}
      {pageId === 4 && <_04 />}
      {pageId === 5 && <_05 />}
      {pageId === 6 && <_06 />}
      {pageId === 7 && <_07 />}
      {pageId === 8 && <_08 />}
      {pageId === 9 && <_09 />}
      {pageId === 10 && <_10 />}
      {pageId === 11 && <_11 />}
      {pageId === 12 && <_12 />}
      {pageId === 13 && <_13 />}
      {pageId === 14 && <_14 />}
      {pageId === 15 && <_15 />}
      {pageId === 16 && <_16 />}
      {pageId === 17 && <_17 />}
    </>
  )
}
