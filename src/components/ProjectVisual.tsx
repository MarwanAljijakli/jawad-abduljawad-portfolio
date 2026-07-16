type ProjectVisualProps = Readonly<{
  variant: "platform" | "security" | "terminal" | "drone";
}>;

function PlatformVisual() {
  return (
    <div className="project-visual project-visual--platform" aria-hidden="true">
      <div className="platform-bar">
        <span>KAU / GYM</span>
        <span>OPERATIONS</span>
      </div>
      <div className="platform-grid">
        <div className="platform-orbit">
          <span>MEMBER</span>
          <i />
          <span>ACCESS</span>
        </div>
        <div className="platform-list">
          <div><span>Subscription</span><i /></div>
          <div><span>Check-in</span><i /></div>
          <div><span>Activity log</span><i /></div>
          <div><span>Status</span><i /></div>
        </div>
      </div>
      <div className="platform-footer">
        <span>FLOW</span><span>PERFORMANCE</span><span>UX</span>
      </div>
    </div>
  );
}

function SecurityVisual() {
  return (
    <div className="project-visual project-visual--terminal project-visual--security" aria-hidden="true">
      <div className="terminal-head">
        <span>kali@jawad:~/labs</span>
        <div><i /><i /><i /></div>
      </div>
      <div className="terminal-body">
        <p><b>$</b> nmap -sV target.lab</p>
        <p className="terminal-muted">enumerate · inspect · validate</p>
        <p><b>$</b> wireshark capture.pcap</p>
        <pre>RECON → WEB TESTING → REPORT</pre>
        <span className="terminal-cursor" />
      </div>
      <div className="terminal-status"><span>KALI / DEBIAN</span><span>CTF / eJPT TRACK</span></div>
    </div>
  );
}

function TerminalVisual() {
  return (
    <div className="project-visual project-visual--terminal" aria-hidden="true">
      <div className="terminal-head">
        <span>cryptoco-py</span>
        <div><i /><i /><i /></div>
      </div>
      <div className="terminal-body">
        <p><b>$</b> cryptoco-py --help</p>
        <p className="terminal-muted">Commands · ping · sprice · markets</p>
        <p><b>$</b> cryptoco-py sprice bitcoin</p>
        <pre>{`{
  "bitcoin": {
    "usd": …
  }
}`}</pre>
        <span className="terminal-cursor" />
      </div>
      <div className="terminal-status"><span>PYTHON CLI</span><span>COINGECKO API</span></div>
    </div>
  );
}

function DroneVisual() {
  return (
    <div className="project-visual project-visual--drone" aria-hidden="true">
      <svg viewBox="0 0 720 500" fill="none">
        <path className="drone-grid" d="M0 100h720M0 200h720M0 300h720M0 400h720M120 0v500M240 0v500M360 0v500M480 0v500M600 0v500" />
        <circle className="drone-ring" cx="360" cy="250" r="178" />
        <circle className="drone-ring drone-ring--inner" cx="360" cy="250" r="112" />
        <path className="drone-arm" d="m360 250-150-95m150 95 150-95m-150 95-150 95m150-95 150 95" />
        <g className="drone-rotor">
          <circle cx="210" cy="155" r="44" /><circle cx="510" cy="155" r="44" />
          <circle cx="210" cy="345" r="44" /><circle cx="510" cy="345" r="44" />
        </g>
        <path className="drone-body" d="m322 224 38-22 38 22 18 54-56 22-56-22 18-54Z" />
        <path className="drone-crosshair" d="M360 34v52M360 414v52M144 250h52M524 250h52" />
        <text x="24" y="40">FLIGHT / CONTROL</text>
        <text x="520" y="472">BUILD / TEST / FLY</text>
      </svg>
    </div>
  );
}

export function ProjectVisual({ variant }: ProjectVisualProps) {
  if (variant === "security") return <SecurityVisual />;
  if (variant === "terminal") return <TerminalVisual />;
  if (variant === "drone") return <DroneVisual />;
  return <PlatformVisual />;
}
