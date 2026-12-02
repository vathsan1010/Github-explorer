import { useState } from "react";

type CloneBoxProps = {
  httpsUrl: string;
  sshUrl: string;
};

function CloneBox({ httpsUrl, sshUrl }: CloneBoxProps) {
  const [open, setOpen] = useState(false);
  const [method, setMethod] = useState<"https" | "ssh">("https");
  const [copied, setCopied] = useState(false);

  const url = method === "https" ? httpsUrl : sshUrl;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="clone">
      <button aria-expanded={open} onClick={() => setOpen(!open)}>
        Code ▾
      </button>

      {open && (
        <div className="clone-panel">
          <div className="clone-tabs">
            <button
              className={method === "https" ? "tab active" : "tab"}
              onClick={() => {
                setMethod("https");
                setCopied(false);
              }}
            >
              HTTPS
            </button>
            <button
              className={method === "ssh" ? "tab active" : "tab"}
              onClick={() => {
                setMethod("ssh");
                setCopied(false);
              }}
            >
              SSH
            </button>
          </div>

          <div className="clone-row">
            <input readOnly value={url} onFocus={(e) => e.target.select()} />
            <button onClick={handleCopy}>{copied ? "Copied!" : "Copy"}</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CloneBox;
