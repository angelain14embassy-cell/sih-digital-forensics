import React, { useState } from 'react';

export default function App() {
  const [targetUrl, setTargetUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [evidenceData, setEvidenceData] = useState(null);

  const handleStartExtraction = async () => {
    if (!targetUrl) return alert("Please enter a target query or URL");
    setLoading(true);
    setEvidenceData(null);

    try {
      // Connects directly to backend running on Port 5001
      const response = await fetch('http://localhost:5001/api/investigate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: targetUrl })
      });
      const data = await response.json();
      setEvidenceData(data);
    } catch (err) {
      alert("Error connecting to Forensic Backend Service on Port 5001. Make sure 'node server.js' is running!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc', color: '#0f172a', padding: '32px', fontFamily: 'sans-serif' }}>
      {/* Header */}
      <header style={{ maxWidth: '1000px', margin: '0 auto 32px auto', display: 'flex', justify: 'space-between', alignItems: 'center', borderBottom: '2px solid #e2e8f0', paddingBottom: '16px' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#c74702', margin: 0 }}>SIH Forensic Engine S17</h1>
          <p style={{ fontSize: '14px', color: '#64748b', margin: '4px 0 0 0' }}>Social Media Evidence Preservation Tool | Team 404 Evidence Found</p>
        </div>
        <span style={{ backgroundColor: '#dcfce7', border: '1px solid #86efac', color: '#15803d', padding: '4px 12px', borderRadius: '16px', fontSize: '12px', fontWeight: '600' }}>
          ● Engine Active (Port 5001)
        </span>
      </header>

      {/* Main Content */}
      <main style={{ maxWidth: '1000px', margin: '0 auto' }}>
        {/* Input Box */}
        <div style={{ backgroundColor: '#ffffff', border: '1px solid #cbd5e1', padding: '24px', borderRadius: '12px', display: 'flex', gap: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
          <input
            type="text"
            placeholder="Enter Target Profile (e.g., shawn mendes, narendra modi, donald trump)"
            value={targetUrl}
            onChange={(e) => setTargetUrl(e.target.value)}
            style={{ flex: 1, backgroundColor: '#ffffff', border: '1px solid #94a3b8', borderRadius: '6px', padding: '12px 16px', fontSize: '14px', color: '#0f172a', outline: 'none' }}
          />
          <button
            onClick={handleStartExtraction}
            disabled={loading}
            style={{ backgroundColor: '#c0c702', color: '#ffffff', fontWeight: '600', padding: '12px 24px', borderRadius: '6px', fontSize: '14px', border: 'none', cursor: 'pointer', opacity: loading ? 0.6 : 1 }}
          >
            {loading ? "Capturing Evidence..." : "Initiate Extraction"}
          </button>
        </div>

        {/* Dynamic Evidence Results */}
        {evidenceData && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginTop: '24px' }}>
            {/* Captured Target Metadata */}
            <div style={{ backgroundColor: '#ffffff', border: '1px solid #cbd5e1', padding: '24px', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
              <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#0f172a', borderBottom: '1px solid #e2e8f0', paddingBottom: '8px', marginTop: 0 }}>
                Captured Evidence Payload
              </h2>
              <div style={{ fontSize: '14px', color: '#334155', lineHeight: '1.6' }}>
                <p><strong>Username:</strong> {evidenceData.profile.username}</p>
                <p><strong>DOM Nodes Audited:</strong> {evidenceData.profile.postCount}</p>
                <p><strong>Originating Server IP:</strong> {evidenceData.forensics.serverIp}</p>

                <p style={{ marginTop: '12px', marginBottom: '4px' }}><strong>Extracted Live Evidence Sample:</strong></p>
                <div style={{ backgroundColor: '#f1f5f9', padding: '12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '13px', fontStyle: 'italic', color: '#0369a1', lineHeight: '1.5', maxHeight: '100px', overflowY: 'auto' }}>
                  "{evidenceData.profile.sampleText}"
                </div>

                {/* Network Connection Mapping Preview */}
                {evidenceData.forensics.networkNodes && (
                  <div style={{ marginTop: '12px' }}>
                    <p style={{ margin: '0 0 4px 0', fontSize: '12px', color: '#64748b' }}><strong>Network Connection Mapping (NetworkX):</strong></p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                      {evidenceData.forensics.networkNodes.map((node, i) => (
                        <span key={i} style={{ backgroundColor: '#e2e8f0', border: '1px solid #cbd5e1', color: '#334155', fontSize: '11px', padding: '2px 8px', borderRadius: '4px' }}>
                          {node.id} ({node.type})
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* SHA-256 Proof of Authenticity Ledger */}
            <div style={{ backgroundColor: '#ffffff', border: '1px solid #cbd5e1', padding: '24px', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#15803d', borderBottom: '1px solid #e2e8f0', paddingBottom: '8px', marginTop: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>Chain of Custody Log</span>
                  <span style={{ fontSize: '12px', color: '#64748b' }}>SHA-256 Verified</span>
                </h2>
                <div style={{ fontFamily: 'monospace', fontSize: '12px', color: '#334155' }}>
                  <div style={{ marginBottom: '12px' }}>
                    <span style={{ color: '#64748b', display: 'block' }}>Acquisition Timestamp:</span>
                    <span>{evidenceData.forensics.timestamp}</span>
                  </div>
                  <div style={{ marginBottom: '12px' }}>
                    <span style={{ color: '#64748b', display: 'block' }}>Resolved Target Endpoint:</span>
                    <span>{evidenceData.forensics.targetUrl}</span>
                  </div>
                  <div>
                    <span style={{ color: '#64748b', display: 'block' }}>Cryptographic Hash (SHA-256):</span>
                    <span style={{ color: '#15803d', fontWeight: 'bold', wordBreak: 'break-all', backgroundColor: '#f1f5f9', padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e1', display: 'block', marginTop: '4px' }}>
                      {evidenceData.forensics.sha256Hash}
                    </span>
                  </div>
                </div>
              </div>

              {/* PDF Download Trigger pointing to Port 5001 */}
              <a
                href={`http://localhost:5001/api/download-report?hash=${evidenceData.forensics.sha256Hash}`}
                download={`Forensic_Report_${evidenceData.profile.username}.pdf`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'block',
                  width: '100%',
                  backgroundColor: '#15803d',
                  color: '#ffffff',
                  fontWeight: '600',
                  padding: '12px 0',
                  borderRadius: '6px',
                  fontSize: '14px',
                  textAlign: 'center',
                  textDecoration: 'none',
                  marginTop: '20px',
                  boxSizing: 'border-box'
                }}
              >
                Download Legal Forensic Package (PDF)
              </a>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}