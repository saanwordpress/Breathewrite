import Image from 'next/image'

export const metadata = { title: 'Coming soon | Breathe Write', robots: { index: false } }

export default function MaintenancePage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#F7F6F2', color: '#2E3337', fontFamily: 'DM Sans, sans-serif', textAlign: 'center', padding: 24 }}>
      <div>
        <Image src="/brand/bw-logo.png" alt="Breathe Write" width={2265} height={437} style={{ height: 40, width: 'auto', margin: '0 auto 32px' }} priority />
        <p style={{ fontSize: 20, fontWeight: 300 }}>Our booking site is coming soon.</p>
        <p style={{ fontSize: 16, fontWeight: 300, marginTop: 12 }}>
          For enquiries, please email <a href="mailto:rosalind@breathewrite.co.uk" style={{ color: '#2E3337' }}>rosalind@breathewrite.co.uk</a>
        </p>
      </div>
    </div>
  )
}
