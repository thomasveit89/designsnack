import type { ReactNode } from 'react'

/** The library, plus a slot where a principle opens on top of it (see @modal). */
export default function LibraryLayout({ children, modal }: { children: ReactNode; modal: ReactNode }) {
  return (
    <>
      {children}
      {modal}
    </>
  )
}
