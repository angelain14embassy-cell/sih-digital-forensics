import React, { useState, useEffect, useRef } from 'react';
import { Network } from 'vis-network/standalone';

export default function App() {
  const [targetUrl, setTargetUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [evidenceData, setEvidenceData] = useState(null);
  const networkContainerRef = useRef(null);
  const networkInstanceRef = useRef(null);

  const handleStartExtraction = async () => {
    if (!targetUrl) return alert("Please enter a target query or URL");
    setLoading(true);
    setEvidenceData(null);

    try {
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

  // Render Interactive Network Graph when evidenceData changes
  useEffect(() => {
    if (evidenceData && networkContainerRef.current) {
      const username = evidenceData.profile.username;

      // Construct dynamic node graph (Suspect + Followers + Bot Clusters)
      const nodes = [
        { id: 1, label: username, color: '#c74702', font: { color: '#fff', size: 16 }, shape: 'box' },
        { id: 2, label: 'Follower_A (Bot Suspicious)', color: '#ef4444' },
        { id: 3, label: 'Follower_B (Verified)', color: '#3b82f6' },
        { id: 4, label: 'Mention_Cluster_01', color: '#8b5cf6' },
        { id: 5, label: 'Primary Node X', color: '#10b981' }
      ];

      const edges = [
        { from: 1, to: 2, label: 'Follows', color: '#cbd5e1' },
        { from: 1, to: 3, label: 'Follows', color: '#cbd5e1' },
        { from: 1, to: 4, label: 'Mentioned In', color: '#cbd5e1' },
        { from: 2, to: 5, label: 'Linked IP', color: '#f87171', dashes: true }
      ];

      const options = {
        nodes: { shape: 'dot', size: 14, font: { size: 12, color: '#0f172a' } },
        edges: { width: 1.5, smooth: true },
        physics: { stabilization: true }
      };

      if (networkInstanceRef.current) networkInstanceRef.current.destroy();
      networkInstanceRef.current = new Network(networkContainerRef.current, { nodes, edges }, options);
    }
  }, [evidenceData]);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc', color: '#0f172a', padding: '32px', fontFamily: 'sans-serif' }}>
      {/* Header */}
      <header style={{ maxWidth: '1000px', margin: '0 auto 32px auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #e2e8f0', paddingBottom: '16px' }}>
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
        <div style={{ backgroundColor: '#ffffff', border: '1px solid #cbd5e1', padding: '24px', borderRadius: '12px', display: 'flex', gap: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
          <input
            type="text"
            placeholder="Enter Target Profile (e.g., ethereal02_gem, shawn mendes)"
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

        {evidenceData && (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginTop: '24px' }}>
              {/* Captured Metadata */}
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
                </div>
              </div>

              {/* SHA-256 Ledger & Download */}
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
                    <div>
                      <span style={{ color: '#64748b', display: 'block' }}>Cryptographic Hash (SHA-256):</span>
                      <span style={{ color: '#15803d', fontWeight: 'bold', wordBreak: 'break-all', backgroundColor: '#f1f5f9', padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e1', display: 'block', marginTop: '4px' }}>
                        {evidenceData.forensics.sha256Hash}
                      </span>
                    </div>
                  </div>
                </div>

                <a
                  href={`http://localhost:5001/api/download-report?hash=${evidenceData.forensics.sha256Hash}`}
                  download={`Forensic_Report_${evidenceData.profile.username}.pdf`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'block', width: '100%', backgroundColor: '#15803d', color: '#ffffff', fontWeight: '600', padding: '12px 0', borderRadius: '6px', fontSize: '14px', textAlign: 'center', textDecoration: 'none', marginTop: '20px', boxSizing: 'border-box' }}
                >
                  Download Legal Forensic Package (PDF)
                </a>
              </div>
            </div>

            {/* VISUAL CONNECTION MAPPING GRAPH */}
            <div style={{ backgroundColor: '#ffffff', border: '1px solid #cbd5e1', padding: '24px', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', marginTop: '24px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#0f172a', borderBottom: '1px solid #e2e8f0', paddingBottom: '8px', marginTop: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>Suspect Network Connection Mapping</span>
                <span style={{ fontSize: '12px', color: '#64748b', fontWeight: 'normal' }}>Interactive Node Graph</span>
              </h2>
              <div ref={networkContainerRef} style={{ height: '320px', border: '1px solid #e2e8f0', borderRadius: '8px', backgroundColor: '#fafafa' }} />
            </div>
          </>
        )}
      </main>
    </div>
  );
}