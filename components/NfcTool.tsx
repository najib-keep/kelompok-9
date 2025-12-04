import React, { useState } from 'react';
import { Radio, Smartphone, AlertTriangle, CheckCircle, ExternalLink } from 'lucide-react';

const NfcTool: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'scanning' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState<string>('');

  const handleWriteNfc = async () => {
    if (!('NDEFReader' in window)) {
      setStatus('error');
      setMessage("Web NFC is not supported on this device/browser. Use Chrome on Android.");
      return;
    }

    try {
      setStatus('scanning');
      setMessage("Tap your NFC tag against the back of your phone now.");

      // @ts-ignore - NDEFReader is experimental
      const ndef = new NDEFReader();
      await ndef.write({
        records: [{ recordType: "url", data: window.location.href }]
      });

      setStatus('success');
      setMessage("Successfully linked this menu to your NFC tag!");
    } catch (error) {
      console.error(error);
      setStatus('error');
      setMessage("Failed to write. Make sure NFC is on and the tag is writable.");
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto min-h-[60vh] flex flex-col items-center justify-center text-center">
      <div className="mb-6 p-4 bg-coffee-gold/10 rounded-full">
        <Radio size={48} className="text-coffee-gold animate-pulse" />
      </div>

      <h2 className="text-2xl font-bold text-white mb-2">Connect NFC Tag</h2>
      <p className="text-white/60 text-sm mb-8">
        Make your poster interactive. Tap the button below and hold a blank NFC tag to your phone to link it to this website.
      </p>

      {status === 'idle' && (
        <button 
          onClick={handleWriteNfc}
          className="w-full py-4 bg-coffee-gold text-coffee-900 font-bold rounded-lg hover:bg-white transition-all flex items-center justify-center gap-2"
        >
          <Smartphone size={20} />
          Start NFC Write Mode
        </button>
      )}

      {status === 'scanning' && (
        <div className="w-full py-4 bg-neutral-800 text-white rounded-lg border border-coffee-gold/50 animate-pulse">
          Writing... Hold tag steady.
        </div>
      )}

      {status === 'success' && (
        <div className="w-full py-4 bg-green-900/50 text-green-200 border border-green-500/50 rounded-lg flex items-center justify-center gap-2">
          <CheckCircle size={20} />
          {message}
        </div>
      )}

      {status === 'error' && (
        <div className="w-full p-4 bg-red-900/30 text-red-200 border border-red-500/30 rounded-lg flex flex-col items-center gap-2">
          <div className="flex items-center gap-2 font-bold">
            <AlertTriangle size={20} />
            Error
          </div>
          <p className="text-xs">{message}</p>
          <button 
            onClick={() => setStatus('idle')}
            className="mt-2 text-xs underline hover:text-white"
          >
            Try Again
          </button>
        </div>
      )}

      <div className="mt-12 border-t border-white/10 pt-6 text-left w-full">
        <h3 className="text-sm font-bold text-white mb-2">How it works:</h3>
        <ol className="list-decimal list-inside text-xs text-white/50 space-y-2">
            <li>Ensure you are on Chrome (Android) and have HTTPS enabled.</li>
            <li>Click the button above.</li>
            <li>Tap a blank NTAG213 or NTAG215 sticker.</li>
            <li>Stick the tag on your physical poster or table.</li>
        </ol>
      </div>
    </div>
  );
};

export default NfcTool;