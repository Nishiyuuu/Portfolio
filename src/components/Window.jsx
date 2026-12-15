// A browser-like frame: an address line on top, the content below.
// `live` adds a small "live" badge next to the address.
export default function Window({ address, live, liveLabel, children }) {
  return (
    <div className="window">
      <div className="window-bar">
        <span className="address">{address}</span>
        {live && (
          <span className="live-badge">
            <span className="live-dot" aria-hidden="true" />
            {liveLabel}
          </span>
        )}
      </div>
      {children}
    </div>
  );
}

// "https://example.com/path/" -> "example.com/path"
export function toAddress(url) {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}
