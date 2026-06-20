export default function DownloadPage() {
  return (
    <div dir="rtl" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #1a2332 0%, #0f172a 100%)',
      fontFamily: 'Tajawal, sans-serif',
      padding: '20px'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '16px',
        padding: '48px',
        textAlign: 'center',
        maxWidth: '420px',
        width: '100%',
        boxShadow: '0 25px 50px rgba(0,0,0,0.3)'
      }}>
        <div style={{
          width: '72px',
          height: '72px',
          background: '#2563EB',
          borderRadius: '16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 24px',
          fontSize: '32px'
        }}>
          📦
        </div>
        <h1 style={{
          fontSize: '22px',
          fontWeight: '700',
          color: '#1a2332',
          marginBottom: '12px'
        }}>
          ملف النشر - Systeme.io Clone
        </h1>
        <p style={{
          fontSize: '14px',
          color: '#64748b',
          marginBottom: '8px',
          lineHeight: '1.8'
        }}>
          جاهز للنشر على Vercel + Supabase
        </p>
        <p style={{
          fontSize: '13px',
          color: '#94a3b8',
          marginBottom: '32px'
        }}>
          الحجم: 115 KB
        </p>
        <a
          href="/api/download"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            background: '#2563EB',
            color: 'white',
            padding: '16px 40px',
            borderRadius: '12px',
            fontSize: '18px',
            fontWeight: '700',
            textDecoration: 'none',
            transition: 'all 0.2s',
            boxShadow: '0 4px 15px rgba(37, 99, 235, 0.4)'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.background = '#1d4ed8'
            e.currentTarget.style.transform = 'translateY(-2px)'
            e.currentTarget.style.boxShadow = '0 8px 25px rgba(37, 99, 235, 0.5)'
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.background = '#2563EB'
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = '0 4px 15px rgba(37, 99, 235, 0.4)'
          }}
        >
          ⬇️ تنزيل الملف
        </a>
      </div>
    </div>
  )
}