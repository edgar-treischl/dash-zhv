import React from 'react';

interface SignatureBlockProps {
  name: string;
  onChange: (name: string) => void;
}

export const SignatureBlock: React.FC<SignatureBlockProps> = ({ name, onChange }) => {
  const signatureFont = 'Dancing Script, cursive';

  return (
    <div style={{ marginBottom: '2rem' }}>
      {/* Name Input Field */}
      <div style={{ marginBottom: '1.5rem' }}>
        <label
          htmlFor="signatureName"
          style={{
            display: 'block',
            marginBottom: '0.5rem',
            fontWeight: '500',
            color: '#212529',
            fontSize: '0.95rem',
          }}
        >
          Unterschrift hinzufügen:
          <span style={{ color: '#dc3545' }}>*</span>
        </label>
        <input
          id="signatureName"
          type="text"
          value={name}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Bitte geben Sie Ihren Namen ein"
          style={{
            width: '100%',
            padding: '0.65rem 0.75rem',
            fontSize: '0.95rem',
            border: '1px solid #dee2e6',
            borderRadius: '4px',
            fontFamily: 'inherit',
            transition: 'border-color 0.2s',
            boxSizing: 'border-box',
          }}
        />
      </div>

      {/* Signature Preview */}
      {name.trim() && (
        <div
          style={{
            border: '2px solid #dee2e6',
            borderRadius: '6px',
            padding: '2rem 1.5rem',
            backgroundColor: '#f8f9fa',
            textAlign: 'center',
            minHeight: '120px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              fontFamily: signatureFont,
              fontSize: '3.5rem',
              fontStyle: 'italic',
              color: '#000000',
              fontWeight: '500',
              letterSpacing: '0.5px',
              lineHeight: '1.2',
            }}
          >
            {name}
          </div>
        </div>
      )}

      {!name.trim() && (
        <div
          style={{
            border: '2px dashed #dee2e6',
            borderRadius: '6px',
            padding: '2rem 1.5rem',
            backgroundColor: '#f8f9fa',
            textAlign: 'center',
            minHeight: '120px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#6c757d',
            fontSize: '0.95rem',
            fontStyle: 'italic',
          }}
        >
          Unterschrift wird hier angezeigt
        </div>
      )}
    </div>
  );
};
