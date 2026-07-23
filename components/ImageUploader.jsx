'use client';

import { useState, useRef, useCallback } from 'react';
import { Upload, Camera, X, ZoomIn } from 'lucide-react';
import { showToast } from '@/components/Toast';

export default function ImageUploader({ onImageChange }) {
  const [preview, setPreview] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const inputRef = useRef(null);

  const handleFile = useCallback((file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('File harus berupa gambar (JPG, PNG, WebP)', 'error');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      showToast('Ukuran gambar maksimal 10 MB', 'error');
      return;
    }

    const url = URL.createObjectURL(file);
    setPreview(url);
    onImageChange(file);
  }, [onImageChange]);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleFile(file);
  }, [handleFile]);

  const handleChange = (e) => handleFile(e.target.files[0]);

  const clear = (e) => {
    e.stopPropagation();
    setPreview(null);
    onImageChange(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <>
      <div
        className={`upload-zone ${isDragging ? 'drag-over' : ''}`}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        style={{ position: 'relative', padding: preview ? 0 : '40px 24px', cursor: 'pointer', overflow: 'hidden' }}
      >
        {preview ? (
          <div style={{ position: 'relative' }}>
            <img
              src={preview}
              alt="Preview omprengan"
              style={{
                width: '100%',
                maxHeight: 320,
                objectFit: 'cover',
                borderRadius: 'var(--radius-lg)',
                display: 'block',
              }}
            />
            {/* Overlay actions */}
            <div style={{
              position: 'absolute',
              top: 10,
              right: 10,
              display: 'flex',
              gap: 8,
            }}>
              <button
                onClick={(e) => { e.stopPropagation(); setZoomed(true); }}
                style={{
                  width: 36, height: 36,
                  borderRadius: '50%',
                  background: 'rgba(0,0,0,0.6)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', color: 'white',
                }}
              >
                <ZoomIn size={16} />
              </button>
              <button
                onClick={clear}
                style={{
                  width: 36, height: 36,
                  borderRadius: '50%',
                  background: 'rgba(239,68,68,0.7)',
                  border: '1px solid rgba(239,68,68,0.5)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', color: 'white',
                }}
              >
                <X size={16} />
              </button>
            </div>

            {/* Label overlay */}
            <div style={{
              position: 'absolute',
              bottom: 0, left: 0, right: 0,
              padding: '8px 14px',
              background: 'linear-gradient(0deg, rgba(0,0,0,0.7) 0%, transparent 100%)',
              borderRadius: '0 0 var(--radius-lg) var(--radius-lg)',
              fontSize: 12,
              color: 'rgba(255,255,255,0.8)',
            }}>
              📷 Klik gambar untuk ganti foto
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
            <div style={{
              width: 72, height: 72,
              borderRadius: '50%',
              background: 'rgba(34, 211, 160, 0.1)',
              border: '1.5px solid rgba(34, 211, 160, 0.25)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Upload size={30} color="var(--green-primary)" />
            </div>
            <div>
              <p style={{ fontWeight: 600, fontSize: 15, color: 'var(--text-primary)', marginBottom: 6 }}>
                Upload foto omprengan dari atas
              </p>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                Drag & drop atau klik untuk memilih file
              </p>
              <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 8 }}>
                JPG, PNG, WebP · Maks. 10 MB
              </p>
            </div>
            <div style={{
              display: 'flex', gap: 12, marginTop: 4,
              padding: '10px 16px',
              background: 'rgba(255,255,255,0.04)',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border)',
            }}>
              <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>💡 Tips:</span>
              <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>
                Foto tegak lurus dari atas agar semua zona terlihat jelas
              </span>
            </div>
          </div>
        )}

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={handleChange}
          style={{ display: 'none' }}
          id="image-upload"
        />
      </div>

      {/* Zoom modal */}
      {zoomed && (
        <div
          onClick={() => setZoomed(false)}
          style={{
            position: 'fixed', inset: 0, zIndex: 10000,
            background: 'rgba(0,0,0,0.85)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 24,
            backdropFilter: 'blur(8px)',
          }}
        >
          <img
            src={preview}
            alt="Zoom preview"
            style={{ maxWidth: '90vw', maxHeight: '85vh', borderRadius: 16, boxShadow: '0 20px 60px rgba(0,0,0,0.8)' }}
          />
          <button
            onClick={() => setZoomed(false)}
            style={{
              position: 'absolute', top: 20, right: 20,
              width: 44, height: 44,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', color: 'white',
            }}
          >
            <X size={20} />
          </button>
        </div>
      )}
    </>
  );
}
