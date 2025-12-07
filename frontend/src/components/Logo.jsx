function Logo({ size = 'md', showText = true }) {
  const sizes = {
    sm: { icon: 'w-8 h-8', text: 'text-lg' },
    md: { icon: 'w-10 h-10', text: 'text-xl' },
    lg: { icon: 'w-16 h-16', text: 'text-3xl' }
  }

  const currentSize = sizes[size] || sizes.md

  return (
    <div className="flex items-center space-x-3">
      {/* Logo Icon */}
      <div className={`${currentSize.icon} relative`}>
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Background Circle */}
          <circle cx="100" cy="100" r="95" fill="url(#gradient1)"/>
          
          {/* Gradient Definition */}
          <defs>
            <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{stopColor:'#9333EA', stopOpacity:1}} />
              <stop offset="50%" style={{stopColor:'#EC4899', stopOpacity:1}} />
              <stop offset="100%" style={{stopColor:'#F59E0B', stopOpacity:1}} />
            </linearGradient>
            <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{stopColor:'#FFFFFF', stopOpacity:1}} />
              <stop offset="100%" style={{stopColor:'#F3E8FF', stopOpacity:1}} />
            </linearGradient>
          </defs>
          
          {/* Share/Network Icon */}
          <circle cx="100" cy="100" r="15" fill="url(#gradient2)"/>
          <circle cx="100" cy="50" r="12" fill="url(#gradient2)"/>
          <line x1="100" y1="85" x2="100" y2="62" stroke="url(#gradient2)" strokeWidth="4" strokeLinecap="round"/>
          <circle cx="65" cy="135" r="12" fill="url(#gradient2)"/>
          <line x1="88" y1="110" x2="73" y2="127" stroke="url(#gradient2)" strokeWidth="4" strokeLinecap="round"/>
          <circle cx="135" cy="135" r="12" fill="url(#gradient2)"/>
          <line x1="112" y1="110" x2="127" y2="127" stroke="url(#gradient2)" strokeWidth="4" strokeLinecap="round"/>
          
          {/* Decorative Arrows */}
          <path d="M 100 45 L 95 50 M 100 45 L 105 50" stroke="url(#gradient2)" strokeWidth="3" strokeLinecap="round" fill="none"/>
          <path d="M 60 135 L 55 130 M 60 135 L 55 140" stroke="url(#gradient2)" strokeWidth="3" strokeLinecap="round" fill="none"/>
          <path d="M 140 135 L 145 130 M 140 135 L 145 140" stroke="url(#gradient2)" strokeWidth="3" strokeLinecap="round" fill="none"/>
        </svg>
      </div>
      
      {/* Logo Text */}
      {showText && (
        <span className={`${currentSize.text} font-bold text-purple-900 tracking-wide`}>
          Social Cross-Poster
        </span>
      )}
    </div>
  )
}

export default Logo
