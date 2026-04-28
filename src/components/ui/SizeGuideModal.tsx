import { Modal } from './Modal'

interface SizeGuideModalProps {
  isOpen: boolean
  onClose: () => void
}

const SIZE_DATA = [
  { size: 'XS', bust: '80–82', waist: '60–62', hips: '85–87' },
  { size: 'S',  bust: '84–86', waist: '64–66', hips: '89–91' },
  { size: 'M',  bust: '88–92', waist: '68–72', hips: '93–97' },
  { size: 'L',  bust: '94–98', waist: '74–78', hips: '99–103' },
  { size: 'XL', bust: '100–104', waist: '80–84', hips: '105–109' },
]

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ isOpen, onClose }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Size Guide" maxWidth="max-w-[540px]">
      <table className="w-full border-collapse text-[13px]">
        <thead>
          <tr className="border-b border-border">
            {['Size', 'Bust (cm)', 'Waist (cm)', 'Hips (cm)'].map((h) => (
              <th
                key={h}
                className="px-3 py-2 text-left text-[10px] tracking-[0.12em] uppercase text-muted font-normal"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {SIZE_DATA.map((row) => (
            <tr key={row.size} className="border-b border-border">
              <td className="px-3 py-3 text-ink">{row.size}</td>
              <td className="px-3 py-3 text-muted">{row.bust}</td>
              <td className="px-3 py-3 text-muted">{row.waist}</td>
              <td className="px-3 py-3 text-muted">{row.hips}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-[12px] text-muted mt-5 leading-[1.7]">
        All measurements are in centimetres. Measure over your underwear for the best fit.
        If you are between sizes, we recommend sizing up.
      </p>
    </Modal>
  )
}
