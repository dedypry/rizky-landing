import type { ReactNode } from 'react'
import { Modal, useOverlayState } from '@heroui/react'

type Size = 'xs' | 'sm' | 'md' | 'lg' | 'cover' | 'full'

interface Props {
  isOpen: boolean
  onClose: () => void
  title?: string
  size?: Size
  /** Perlebar dialog (untuk konten dua kolom / form besar) */
  wide?: boolean
  children: ReactNode
  footer?: ReactNode
}

/** Pembungkus Modal HeroUI agar pemakaian lebih ringkas. */
export function AppModal({ isOpen, onClose, title, size = 'md', wide, children, footer }: Props) {
  const state = useOverlayState({
    isOpen,
    onOpenChange: (open) => {
      if (!open) onClose()
    },
  })

  return (
    <Modal state={state}>
      <Modal.Backdrop>
        <Modal.Container size={size} scroll="inside">
          <Modal.Dialog className={`overflow-hidden ${wide ? 'w-full max-w-4xl' : ''}`}>
            <Modal.CloseTrigger />
            {title && (
              <Modal.Header>
                <Modal.Heading>{title}</Modal.Heading>
              </Modal.Header>
            )}
            <Modal.Body>{children}</Modal.Body>
            {footer && <Modal.Footer>{footer}</Modal.Footer>}
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  )
}
